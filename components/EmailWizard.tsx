import React, { useState } from 'react';
import { 
  X, ChevronLeft, Monitor, Smartphone, Undo, Redo, 
  Type, MousePointer2, Heading, LayoutTemplate, Image as ImageIcon, Minus, List,
  Check, Search, Info, Clock, Send, Plus
} from 'lucide-react';

interface EmailWizardProps {
  isOpen: boolean;
  onClose: () => void;
  recipientCount: number;
}

const LAYOUTS = [
  { id: 'sales', name: 'Sales', description: 'Send targeted outreach to sales leads.' },
  { id: 'announcement', name: 'Announcement', description: 'Call out important updates or announce big events.' },
  { id: 'newsletter', name: 'Newsletter', description: 'Share regular updates or other forms of brand promotion.' },
  { id: 'richtext', name: 'Rich Text', description: 'Use this simple text-only layout for quick and clear messages.' },
  { id: 'plaintext', name: 'Plain Text', description: 'Compose plain text emails from scratch.' },
];

export const EmailWizard: React.FC<EmailWizardProps> = ({ isOpen, onClose, recipientCount }) => {
  const [step, setStep] = useState(1);
  const [selectedLayout, setSelectedLayout] = useState<string | null>(null);
  const [subject, setSubject] = useState('Sales');
  const [sendOption, setSendOption] = useState<'now' | 'later'>('now');

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1 && !selectedLayout) return;
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    if (step === 1) onClose();
    else setStep(prev => prev - 1);
  };

  const handleSend = () => {
    alert(`Email sent to ${recipientCount} recipients!`);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[70] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-[1280px] h-[90vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-between px-6 bg-white shrink-0">
          <div className="flex items-center gap-4">
             {step > 1 && (
               <button onClick={handleBack} className="text-slate-400 hover:text-slate-600">
                 <ChevronLeft className="h-6 w-6" />
               </button>
             )}
             <h2 className="text-xl font-normal text-slate-800">
               {step === 1 ? 'Select an Email Layout' : step === 2 ? 'Edit Email' : 'Sales'}
             </h2>
          </div>
          <div className="flex items-center gap-3">
             {step === 2 && (
               <div className="flex bg-slate-100 rounded-lg p-1 mr-4">
                  <button className="p-1.5 bg-white shadow-sm rounded text-blue-600"><Monitor className="h-4 w-4" /></button>
                  <button className="p-1.5 text-slate-400 hover:text-slate-600"><Smartphone className="h-4 w-4" /></button>
               </div>
             )}
             {step === 2 && (
               <div className="flex gap-2 mr-4 border-r border-slate-200 pr-4">
                  <button className="text-slate-400 hover:text-slate-600"><Undo className="h-5 w-5" /></button>
                  <button className="text-slate-400 hover:text-slate-600"><Redo className="h-5 w-5" /></button>
               </div>
             )}
             <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
               <X className="h-6 w-6" />
             </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-hidden bg-white flex">
           
           {/* STEP 1: Layout Selection */}
           {step === 1 && (
             <div className="w-full h-full flex flex-col p-8 overflow-y-auto">
                <h3 className="text-slate-600 font-semibold mb-6 text-sm">Layout Options</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                   {LAYOUTS.map(layout => (
                     <div 
                       key={layout.id}
                       onClick={() => setSelectedLayout(layout.id)}
                       className={`
                         bg-white border rounded-lg p-4 cursor-pointer transition-all h-[280px] flex flex-col relative group
                         ${selectedLayout === layout.id ? 'border-blue-600 ring-1 ring-blue-600 shadow-md' : 'border-slate-200 hover:border-blue-300 hover:shadow-sm'}
                       `}
                     >
                        {/* Selection Corner Triangle */}
                        {selectedLayout === layout.id && (
                          <div className="absolute top-0 right-0 z-10">
                              <div className="w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-blue-600 rounded-tr-lg"></div>
                              <Check className="absolute top-[-36px] right-[4px] h-4 w-4 text-white" strokeWidth={3} />
                          </div>
                        )}

                        {/* Preview Area (Skeleton) */}
                        <div className="flex-1 bg-slate-50 border border-slate-100 rounded mb-4 overflow-hidden relative p-4 flex flex-col">
                           {layout.id === 'plaintext' ? (
                             <div className="w-full h-full flex items-center justify-center">
                                  <Plus className="h-8 w-8 text-slate-300" />
                             </div>
                           ) : (
                             <div className="w-full h-full flex flex-col">
                                 {/* Image Placeholder */}
                                 <div className="bg-slate-200 w-full h-24 mb-3 rounded-sm"></div>
                                 {/* Text Lines */}
                                 <div className="space-y-2">
                                     <div className="h-2 bg-slate-200 rounded w-full"></div>
                                     <div className="h-2 bg-slate-200 rounded w-2/3"></div>
                                     {(layout.id === 'sales' || layout.id === 'newsletter') && (
                                       <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                                     )}
                                 </div>
                             </div>
                           )}
                        </div>

                        {/* Card Meta */}
                        <div>
                            <h4 className="font-bold text-slate-800 text-sm mb-1">{layout.name}</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">{layout.description}</p>
                        </div>
                     </div>
                   ))}
                </div>
             </div>
           )}

           {/* STEP 2: Visual Builder */}
           {step === 2 && (
             <div className="w-full h-full flex flex-col">
                {/* Subject Line */}
                <div className="bg-white p-4 border-b border-slate-200 flex items-center gap-4">
                  <span className="text-sm font-medium text-red-500">* Subject</span>
                  <div className="flex-1 relative">
                    <input 
                      type="text" 
                      value={subject} 
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full border-b border-slate-300 focus:border-blue-500 outline-none pb-1 text-slate-800"
                    />
                    <button className="absolute right-0 top-0 text-slate-400"><Monitor className="h-4 w-4" /></button>
                  </div>
                </div>

                <div className="flex-1 flex overflow-hidden">
                   {/* Main Canvas */}
                   <div className="flex-1 bg-slate-100 p-8 overflow-y-auto flex justify-center">
                      <div className="bg-white w-full max-w-2xl min-h-[800px] shadow-sm border border-slate-200 p-8">
                         {/* Email Content Visuals */}
                         <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-lg p-4 mb-6 transition-colors cursor-pointer group relative">
                            <div className="bg-slate-100 aspect-video rounded-lg flex items-center justify-center mb-4">
                               <ImageIcon className="h-16 w-16 text-slate-300" />
                            </div>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-blue-600 text-white text-xs px-2 py-1 rounded cursor-pointer">Edit Image</div>
                         </div>

                         <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-lg p-4 transition-colors cursor-pointer group relative">
                            <h1 className="text-3xl font-bold text-slate-900 text-center mb-4">Lorem Ipsum</h1>
                            <p className="text-slate-600 text-center leading-relaxed">
                              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sem nisl, molestie vitae risus in, finibus tincidunt est. Praesent nec tellus nisl. Sed eget leo non magna pharetra fringilla. Donec neque lacus, luctus ut arcu nec, varius euismod ex.
                            </p>
                            <p className="text-slate-600 text-center leading-relaxed mt-4">
                              Morbi pulvinar et nulla sed fermentum. Maecenas ut lectus volutpat odio dignissim finibus id quis elit. Aliquam id enim volutpat, fringilla leo sed, vulputate arcu.
                            </p>
                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 bg-blue-600 text-white text-xs px-2 py-1 rounded cursor-pointer">Edit Text</div>
                         </div>
                         
                         <div className="grid grid-cols-2 gap-4 mt-8">
                             <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-lg p-4 h-40 bg-slate-50 flex items-center justify-center">
                                <ImageIcon className="h-8 w-8 text-slate-300" />
                             </div>
                             <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-lg p-4 h-40 bg-slate-50 flex items-center justify-center">
                                <ImageIcon className="h-8 w-8 text-slate-300" />
                             </div>
                         </div>
                      </div>
                   </div>

                   {/* Right Sidebar */}
                   <div className="w-80 bg-white border-l border-slate-200 overflow-y-auto">
                      <div className="p-4 border-b border-slate-200">
                         <h3 className="font-medium text-slate-700">Insert Element</h3>
                      </div>
                      <div className="p-4 grid grid-cols-3 gap-4">
                         {[
                           { name: 'Paragraph', icon: Type },
                           { name: 'Button', icon: MousePointer2 },
                           { name: 'Heading', icon: Heading },
                           { name: 'Section', icon: LayoutTemplate },
                           { name: 'Image', icon: ImageIcon },
                           { name: 'Divider', icon: Minus },
                           { name: 'List', icon: List },
                         ].map(el => (
                           <div key={el.name} className="flex flex-col items-center gap-2 cursor-grab active:cursor-grabbing hover:bg-slate-50 p-2 rounded transition-colors">
                              <el.icon className="h-6 w-6 text-blue-600" />
                              <span className="text-xs text-slate-600">{el.name}</span>
                           </div>
                         ))}
                      </div>

                      <div className="p-4 border-t border-slate-200 mt-4">
                         <h3 className="font-medium text-slate-700 mb-4">Themes</h3>
                         <div className="space-y-4">
                            <div className="flex items-center gap-3 p-2 bg-blue-50 border border-blue-200 rounded cursor-pointer">
                               <div className="w-10 h-10 rounded bg-gradient-to-br from-blue-500 to-slate-800"></div>
                               <span className="text-sm font-medium">Default</span>
                               <Check className="h-4 w-4 text-blue-600 ml-auto" />
                            </div>
                            <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer">
                               <div className="w-10 h-10 rounded bg-gradient-to-br from-green-700 to-green-900"></div>
                               <span className="text-sm font-medium">Forest</span>
                            </div>
                            <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer">
                               <div className="w-10 h-10 rounded bg-gradient-to-br from-red-700 to-yellow-500"></div>
                               <span className="text-sm font-medium">Autumn</span>
                            </div>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
           )}

           {/* STEP 3: Preview & Send */}
           {step === 3 && (
             <div className="w-full h-full flex">
                {/* Left Config Panel */}
                <div className="w-[500px] bg-white border-r border-slate-200 p-8 overflow-y-auto flex flex-col">
                   <div className="text-center mb-8">
                      <h2 className="text-xl text-slate-600 mb-2">Total Estimated Recipients <Info className="inline h-4 w-4 text-blue-600" /></h2>
                      <span className="text-4xl font-bold text-slate-800">{recipientCount}</span>
                   </div>

                   <div className="space-y-6 flex-1">
                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                            From <Info className="h-3 w-3 text-blue-600" />
                         </label>
                         <div className="w-full bg-slate-100 border border-slate-300 rounded px-3 py-2 text-sm text-slate-600">
                            Trial TIT NFC, TIT Bengaluru and Vikrant gupta &lt;tayal12110@gmail.com&gt;
                         </div>
                      </div>

                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1">
                            <span className="text-red-500">*</span> Recipients <Info className="h-3 w-3 text-blue-600" />
                         </label>
                         <div className="w-full border border-slate-300 rounded-lg p-1 flex flex-wrap gap-2 min-h-[42px]">
                            <div className="bg-purple-100 border border-purple-200 text-purple-800 text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1">
                               <span className="bg-purple-600 text-white rounded p-0.5"><List className="h-3 w-3" /></span>
                               Recent ({recipientCount}) 
                               <button className="hover:text-purple-900"><X className="h-3 w-3" /></button>
                            </div>
                         </div>
                         <p className="text-xs text-slate-500 mt-1">Recipient email addresses are hidden from each other when sending a list email</p>
                      </div>

                      <div>
                         <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                         <div className="text-sm text-slate-800 font-medium">{subject}</div>
                      </div>

                      <div className="pt-6 border-t border-slate-200">
                         <h3 className="text-lg font-normal text-slate-600 mb-4">Send Options</h3>
                         <div className="space-y-3">
                            <label className="flex items-center gap-3 cursor-pointer">
                               <input 
                                 type="radio" 
                                 name="sendOption" 
                                 checked={sendOption === 'now'} 
                                 onChange={() => setSendOption('now')}
                                 className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                               />
                               <span className="text-sm text-slate-700">Send Now</span>
                            </label>
                            <label className="flex items-center gap-3 cursor-pointer">
                               <input 
                                 type="radio" 
                                 name="sendOption" 
                                 checked={sendOption === 'later'} 
                                 onChange={() => setSendOption('later')}
                                 className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                               />
                               <span className="text-sm text-slate-700 flex items-center gap-2">Send Later <Clock className="h-3 w-3 text-slate-400" /></span>
                            </label>
                         </div>
                      </div>
                      
                      <div className="mt-auto pt-6 flex items-center gap-2 text-xs text-blue-600">
                         <Info className="h-3 w-3" />
                         <span>10/10 send limits remaining</span>
                      </div>
                   </div>
                </div>

                {/* Right Preview Panel */}
                <div className="flex-1 bg-slate-100 p-8 flex flex-col">
                   <div className="bg-white rounded-t-lg border border-slate-200 p-2 flex items-center gap-2 mb-0">
                      <Info className="h-4 w-4 text-blue-600" />
                      <span className="text-sm font-medium text-slate-700">Recipient Preview</span>
                   </div>
                   <div className="bg-white border-x border-slate-200 p-3 relative">
                      <input 
                        type="text" 
                        placeholder="Select a recipient to preview..." 
                        className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm"
                      />
                      <Search className="absolute right-5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                   </div>
                   
                   <div className="flex-1 bg-white border border-slate-200 border-t-0 p-8 overflow-y-auto flex justify-center">
                      <div className="w-full max-w-lg">
                          {/* Simplified Preview Content */}
                          <div className="bg-slate-100 aspect-video rounded-lg flex items-center justify-center mb-6">
                             <ImageIcon className="h-12 w-12 text-slate-300" />
                          </div>
                          <h1 className="text-2xl font-bold text-center mb-4 text-slate-900">Lorem Ipsum</h1>
                          <p className="text-slate-600 text-center text-sm leading-relaxed">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer sem nisl, molestie vitae risus in, finibus tincidunt est. Praesent nec tellus nisl. Sed eget leo non magna pharetra fringilla.
                          </p>
                      </div>
                   </div>
                </div>
             </div>
           )}

        </div>

        {/* Footer */}
        <div className="h-16 border-t border-slate-200 flex items-center justify-end px-6 bg-white gap-3 shrink-0">
           {step === 1 && (
             <button onClick={handleNext} disabled={!selectedLayout} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium disabled:opacity-50 transition-colors">
                Select & Continue
             </button>
           )}
           {step > 1 && (
             <>
               <button onClick={() => setStep(2)} className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-full text-sm font-medium transition-colors">
                  Back to Edit
               </button>
               <button className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-4 py-2 rounded-full text-sm font-medium transition-colors">
                  Save as Draft
               </button>
               <button onClick={step === 2 ? handleNext : handleSend} className="bg-blue-600 hover:bg-blue-700 text-white px