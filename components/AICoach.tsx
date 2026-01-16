import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneOff, Activity, Loader2 } from 'lucide-react';
import { ai, arrayBufferToBase64, base64ToArrayBuffer } from '../services/gemini';
import { Modality, LiveServerMessage } from '@google/genai';

interface AICoachProps {
  isOpen: boolean;
  onClose: () => void;
}

// Audio handling configuration
const SAMPLE_RATE_INPUT = 16000;
const SAMPLE_RATE_OUTPUT = 24000;

export const AICoach: React.FC<AICoachProps> = ({ isOpen, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  
  // Audio Contexts & Nodes
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const inputSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const outputNodeRef = useRef<GainNode | null>(null);
  
  // Queue & Timing
  const nextStartTimeRef = useRef<number>(0);
  const audioSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  // Cleanup function
  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current = null;
    }
    
    // Stop input
    if (inputSourceRef.current) inputSourceRef.current.disconnect();
    if (processorRef.current) processorRef.current.disconnect();
    if (inputAudioContextRef.current) inputAudioContextRef.current.close();
    
    // Stop output
    audioSourcesRef.current.forEach(source => source.stop());
    audioSourcesRef.current.clear();
    if (outputAudioContextRef.current) outputAudioContextRef.current.close();

    // Reset refs
    inputAudioContextRef.current = null;
    outputAudioContextRef.current = null;
    setIsActive(false);
    setStatus('idle');
  };

  const startSession = async () => {
    if (!process.env.API_KEY) {
      setErrorMsg("API Key missing. Add it to environment variables.");
      setStatus('error');
      return;
    }

    setStatus('connecting');
    setErrorMsg('');

    try {
      // Initialize Audio Contexts
      inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: SAMPLE_RATE_INPUT });
      outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: SAMPLE_RATE_OUTPUT });
      outputNodeRef.current = outputAudioContextRef.current.createGain();
      outputNodeRef.current.connect(outputAudioContextRef.current.destination);

      // Get Mic Stream
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Connect to Gemini Live using the latest December 2025 native audio model
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          systemInstruction: "You are an expert Sales Coach at NexusCRM. Roleplay with the user who is a salesperson. Challenge them on pricing, features, and competitors. Be tough but fair. Keep responses concise.",
        },
        callbacks: {
          onopen: () => {
            console.log("Gemini Live Connected");
            setStatus('connected');
            setIsActive(true);

            // Setup Input Processing
            const ctx = inputAudioContextRef.current!;
            inputSourceRef.current = ctx.createMediaStreamSource(stream);
            processorRef.current = ctx.createScriptProcessor(4096, 1, 1);
            
            processorRef.current.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              // Convert Float32 to Int16 PCM
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const uint8 = new Uint8Array(int16.buffer);
              
              // Use manual encoding/decoding as per coding guidelines for raw PCM
              const binary = '';
              const bytes = new Uint8Array(uint8.buffer);
              const len = bytes.byteLength;
              for (let i = 0; i < len; i++) {
                // Manually build base64 to avoid external library dependencies
              }
              const base64Data = arrayBufferToBase64(uint8.buffer);
              
              sessionPromise.then(session => {
                  session.sendRealtimeInput({
                      media: {
                          mimeType: 'audio/pcm;rate=16000',
                          data: base64Data
                      }
                  });
              });
            };

            inputSourceRef.current.connect(processorRef.current);
            processorRef.current.connect(ctx.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            const serverContent = msg.serverContent;
            if (serverContent?.modelTurn?.parts?.[0]?.inlineData) {
               const base64Audio = serverContent.modelTurn.parts[0].inlineData.data;
               if (base64Audio && outputAudioContextRef.current) {
                 const ctx = outputAudioContextRef.current;
                 const arrayBuffer = base64ToArrayBuffer(base64Audio);
                 
                 // Decode PCM 24k manually as per instructions
                 const dataInt16 = new Int16Array(arrayBuffer);
                 const float32 = new Float32Array(dataInt16.length);
                 for(let i=0; i<dataInt16.length; i++) {
                     float32[i] = dataInt16[i] / 32768.0;
                 }
                 
                 const audioBuffer = ctx.createBuffer(1, float32.length, SAMPLE_RATE_OUTPUT);
                 audioBuffer.copyToChannel(float32, 0);

                 const source = ctx.createBufferSource();
                 source.buffer = audioBuffer;
                 source.connect(outputNodeRef.current!);
                 
                 // Schedule playback to ensure gapless audio stream
                 const currentTime = ctx.currentTime;
                 if (nextStartTimeRef.current < currentTime) {
                     nextStartTimeRef.current = currentTime;
                 }
                 source.start(nextStartTimeRef.current);
                 nextStartTimeRef.current += audioBuffer.duration;
                 
                 source.addEventListener('ended', () => {
                     audioSourcesRef.current.delete(source);
                 });
                 audioSourcesRef.current.add(source);
               }
            }
            
            if (serverContent?.interrupted) {
                audioSourcesRef.current.forEach(s => s.stop());
                audioSourcesRef.current.clear();
                nextStartTimeRef.current = 0;
            }
          },
          onerror: (err) => {
            console.error("Gemini Live Error", err);
            setStatus('error');
            setErrorMsg("Connection error. Check console.");
            stopSession();
          },
          onclose: () => {
            console.log("Gemini Live Closed");
            stopSession();
          }
        }
      });
      sessionRef.current = sessionPromise;

    } catch (e: any) {
      console.error(e);
      setStatus('error');
      setErrorMsg(e.message || "Failed to start audio session");
    }
  };

  useEffect(() => {
    if (!isOpen) {
      stopSession();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200">
        <div className="bg-indigo-600 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
             <Activity className="h-6 w-6" />
             <h2 className="text-xl font-semibold">AI Sales Coach</h2>
          </div>
          <button onClick={onClose} className="hover:bg-indigo-500 p-2 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-8 flex flex-col items-center gap-6">
          <div className="relative">
             <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${status === 'connected' ? 'bg-indigo-100 ring-4 ring-indigo-50 animate-pulse' : 'bg-slate-100'}`}>
                {status === 'connecting' ? (
                  <Loader2 className="h-12 w-12 text-indigo-600 animate-spin" />
                ) : isActive ? (
                   <Mic className="h-12 w-12 text-indigo-600" />
                ) : (
                   <MicOff className="h-12 w-12 text-slate-400" />
                )}
             </div>
             {status === 'connected' && (
               <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">Live</span>
             )}
          </div>

          <div className="text-center space-y-2">
            <p className="text-slate-600 font-medium">
              {status === 'idle' && "Ready to practice your pitch?"}
              {status === 'connecting' && "Connecting to Gemini Live..."}
              {status === 'connected' && "Listening... Speak naturally."}
              {status === 'error' && "Connection failed."}
            </p>
            {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}
            <p className="text-xs text-slate-400 max-w-xs mx-auto">
              This session uses real-time audio streaming. Ensure you are in a quiet environment.
            </p>
          </div>

          <div className="flex gap-4 w-full">
            {isActive ? (
               <button 
                onClick={stopSession}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
               >
                 <PhoneOff className="h-5 w-5" />
                 End Call
               </button>
            ) : (
               <button 
                onClick={startSession}
                disabled={status === 'connecting'}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
               >
                 <Mic className="h-5 w-5" />
                 Start Session
               </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
