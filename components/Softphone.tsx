import React, { useState } from 'react';
import { Phone, User, Mic, FileText, Send, Save, X } from 'lucide-react';
import { summarizeCallNotes } from '../services/gemini';
import { useData } from '../context/DataContext';
import { AICoach } from './AICoach';

export const Softphone: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [callStatus, setCallStatus] = useState<'idle' | 'calling' | 'in-call' | 'ended'>('idle');
  const [callNotes, setCallNotes] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [showCoach, setShowCoach] = useState(false);

  const { addActivity, contacts } = useData();

  const handleCall = () => {
    if (!phoneNumber) return;
    setCallStatus('calling');
    setTimeout(() => setCallStatus('in-call'), 2000);
  };

  const endCall = () => {
    setCallStatus('ended');
  };

  const handleDigit = (digit: string) => {
    setPhoneNumber(prev => prev + digit);
  };

  const handleSaveLog = async () => {
    if (isSummarizing) return;
    setIsSummarizing(true);
    
    // AI Summarization
    const summary = await summarizeCallNotes(callNotes);
    
    // Find contact if exists
    const contact = contacts.find(c => c.phone.includes(phoneNumber) || c.name.toLowerCase().includes(phoneNumber.toLowerCase()));
    
    addActivity({
      type: 'call',
      description: `Call to ${phoneNumber}: ${summary}`,
      timestamp: new Date(),
      contactId: contact ? contact.id : 'unknown',
    });

    setIsSummarizing(false);
    setCallStatus('idle');
    setCallNotes('');
    setPhoneNumber('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 bg-indigo-600 rounded-full shadow-xl flex items-center justify-center text-white hover:bg-indigo-700 hover:scale-105 transition-all z-40"
      >
        <Phone className="h-6 w-6" />
      </button>
    );
  }

  return (
    <>
      <div className="fixed bottom-24 right-6 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col z-40">
        {/* Header */}
        <div className="bg-slate-900 p-4 flex justify-between items-center text-white">
          <h3 className="font-semibold flex items-center gap-2">
            <Phone className="h-4 w-4" /> Dialer
          </h3>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowCoach(true)} className="text-xs bg-indigo-500 hover:bg-indigo-600 px-2 py-1 rounded">
               AI Coach
            </button>
            <button onClick={() => setIsOpen(false)} className="hover:text-slate-300">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 flex-1">
          {callStatus === 'idle' ? (
            <>
              <input 
                type="text" 
                value={phoneNumber} 
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter number or name..."
                className="w-full text-2xl text-center font-bold text-slate-800 outline-none mb-6 border-b border-slate-200 pb-2"
              />
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[1,2,3,4,5,6,7,8,9,'*',0,'#'].map(d => (
                  <button 
                    key={d}
                    onClick={() => handleDigit(String(d))}
                    className="h-12 w-full bg-slate-50 hover:bg-slate-100 rounded-lg font-semibold text-lg text-slate-700 transition-colors"
                  >
                    {d}
                  </button>
                ))}
              </div>
              <button 
                onClick={handleCall}
                disabled={!phoneNumber}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Phone className="h-5 w-5 fill-current" /> Call
              </button>
            </>
          ) : callStatus === 'calling' || callStatus === 'in-call' ? (
            <div className="flex flex-col items-center justify-center h-full gap-6 py-6">
              <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center animate-pulse">
                 <User className="h-10 w-10 text-slate-400" />
              </div>
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-800">{phoneNumber}</h3>
                <p className="text-green-600 font-medium">
                  {callStatus === 'calling' ? 'Calling...' : '00:42'}
                </p>
              </div>
              
              <div className="w-full mt-4">
                 <textarea 
                  value={callNotes}
                  onChange={(e) => setCallNotes(e.target.value)}
                  placeholder="Type notes during call..."
                  className="w-full h-24 p-2 text-sm bg-yellow-50 border border-yellow-200 rounded-lg resize-none outline-none"
                 />
              </div>

              <div className="flex gap-4 w-full">
                <button className="flex-1 bg-slate-100 p-3 rounded-full flex justify-center text-slate-600 hover:bg-slate-200">
                  <Mic className="h-6 w-6" />
                </button>
                <button onClick={endCall} className="flex-1 bg-red-500 p-3 rounded-full flex justify-center text-white hover:bg-red-600 shadow-lg shadow-red-200">
                  <Phone className="h-6 w-6 transform rotate-135" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
               <div className="bg-green-50 p-3 rounded-lg text-center">
                  <p className="text-green-700 font-medium">Call Ended</p>
                  <p className="text-xs text-green-600">Duration: 4m 12s</p>
               </div>
               
               <div className="flex-1">
                 <label className="text-xs font-semibold text-slate-500 mb-1 block">Call Notes</label>
                 <textarea 
                    value={callNotes}
                    onChange={(e) => setCallNotes(e.target.value)}
                    className="w-full h-32 p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Enter call details..."
                 />
               </div>

               <div className="flex gap-2">
                  <button 
                    onClick={() => setCallStatus('idle')}
                    className="flex-1 py-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                  >
                    Discard
                  </button>
                  <button 
                    onClick={handleSaveLog}
                    disabled={isSummarizing}
                    className="flex-1 bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 flex items-center justify-center gap-2"
                  >
                    {isSummarizing ? (
                      <span className="animate-spin">⌛</span>
                    ) : (
                      <Save className="h-4 w-4" />
                    )}
                    Log Call
                  </button>
               </div>
            </div>
          )}
        </div>
      </div>
      
      <AICoach isOpen={showCoach} onClose={() => setShowCoach(false)} />
    </>
  );
};