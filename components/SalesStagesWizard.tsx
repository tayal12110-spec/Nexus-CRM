
import React, { useState } from 'react';
import { X, Plus, Trash2, Info, ChevronLeft, Check } from 'lucide-react';

interface SalesStagesWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SalesStagesWizard: React.FC<SalesStagesWizardProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  
  // Mock State for Lead Statuses
  const [leadStatuses, setLeadStatuses] = useState([
    { id: 1, name: 'New', default: true, converted: false },
    { id: 2, name: 'Contacted', default: false, converted: false },
    { id: 3, name: 'Nurturing', default: false, converted: false },
    { id: 4, name: 'Qualified', default: false, converted: true },
    { id: 5, name: 'Unqualified', default: false, converted: false },
  ]);

  // Mock State for Opportunity Stages
  const [oppStages, setOppStages] = useState([
    { id: 1, name: 'Qualify', description: '', status: 'Open', probability: 10 },
    { id: 2, name: 'Meet & Present', description: '', status: 'Open', probability: 25 },
    { id: 3, name: 'Propose', description: '', status: 'Open', probability: 50 },
    { id: 4, name: 'Negotiate', description: '', status: 'Open', probability: 75 },
    { id: 5, name: 'Closed Won', description: '', status: 'Won', probability: 100 },
  ]);

  if (!isOpen) return null;

  const handleAddLeadStatus = () => {
    const ids = leadStatuses.map(s => s.id);
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
    setLeadStatuses([...leadStatuses, { id: newId, name: '', default: false, converted: false }]);
  };

  const handleDeleteLeadStatus = (id: number) => {
    setLeadStatuses(leadStatuses.filter(s => s.id !== id));
  };

  const handleAddOppStage = () => {
    const ids = oppStages.map(s => s.id);
    const newId = ids.length > 0 ? Math.max(...ids) + 1 : 1;
    setOppStages([...oppStages, { id: newId, name: '', description: '', status: 'Open', probability: 0 }]);
  };

  const handleDeleteOppStage = (id: number) => {
    setOppStages(oppStages.filter(s => s.id !== id));
  };

  // --- RENDER STEPS ---

  const renderStep1 = () => (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto text-center animate-fade-in">
        <h2 className="text-2xl font-normal text-slate-800 mb-8">Get to know the sales funnel</h2>
        
        <p className="text-sm text-slate-600 max-w-3xl mb-12 leading-relaxed">
            Stages are organized by leads and opportunities. Leads are prospective customers who are interested in your awesome product or service, but you haven't vetted them yet. 
            Opportunities are deals in progress with prospective customers who you've looked into.
        </p>

        <div className="relative w-full max-w-lg h-80 mb-12 flex items-center justify-center">
            {/* Funnel Visualization */}
            <div className="flex flex-col items-center w-64 space-y-1 relative">
                {/* Top Trapezoid */}
                <div className="h-16 w-full bg-[#4facfe] clip-trapezoid-1"></div>
                {/* Middle Trapezoids */}
                <div className="h-14 w-[85%] bg-[#00f2fe] bg-gradient-to-b from-[#0099f7] to-[#007ad9] clip-trapezoid-2"></div>
                <div className="h-12 w-[70%] bg-[#007ad9] clip-trapezoid-3"></div>
                <div className="h-10 w-[55%] bg-[#005fb3] clip-trapezoid-4"></div>
                {/* Bottom Triangle */}
                <div className="h-12 w-[40%] bg-[#014486] clip-triangle"></div>

                {/* Dotted Line */}
                <div className="absolute top-[45%] left-[-100px] right-[-100px] border-t-2 border-dashed border-indigo-300 flex items-center justify-between">
                     <div className="w-2 h-2 bg-indigo-400"></div>
                     <div className="w-2 h-2 bg-indigo-400"></div>
                </div>
            </div>

            {/* Labels */}
            <div className="absolute left-0 top-[20%] text-left w-48">
                <p className="text-sm text-slate-600">Leads - unqualified prospects at the top of the funnel</p>
            </div>
            <div className="absolute left-0 top-[60%] text-left w-48">
                <p className="text-sm text-slate-600">Opportunities - deals with qualified prospects at the middle and bottom of the funnel</p>
            </div>
        </div>

        <button 
            onClick={() => setStep(2)}
            className="px-8 py-2 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors"
        >
            Start
        </button>

        <style>{`
            .clip-trapezoid-1 { clip-path: polygon(0 0, 100% 0, 92% 100%, 8% 100%); }
            .clip-trapezoid-2 { clip-path: polygon(0 0, 100% 0, 90% 100%, 10% 100%); }
            .clip-trapezoid-3 { clip-path: polygon(0 0, 100% 0, 88% 100%, 12% 100%); }
            .clip-trapezoid-4 { clip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%); }
            .clip-triangle { clip-path: polygon(0 0, 100% 0, 50% 100%); }
        `}</style>
    </div>
  );

  const renderStep2 = () => (
    <div className="flex flex-col h-full animate-fade-in">
        <div className="p-6 pb-2">
            <h2 className="text-xl font-normal text-slate-800 mb-1">Set your stages</h2>
            
            {/* Lead Statuses Section */}
            <div className="mb-8">
                <div className="flex justify-between items-end mb-2">
                    <h3 className="text-lg text-slate-600 font-light">Lead Statuses <Info className="inline h-3 w-3 text-blue-500 mb-1 cursor-help" /></h3>
                    <button type="button" onClick={handleAddLeadStatus} className="text-blue-600 border border-blue-600 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50">Add</button>
                </div>
                
                <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 bg-slate-100 text-xs font-semibold text-slate-500 border-b border-slate-200">
                        <div className="col-span-1 text-center"></div>
                        <div className="col-span-6">Status Name</div>
                        <div className="col-span-2 text-center">Default</div>
                        <div className="col-span-2 text-center">Converted</div>
                        <div className="col-span-1 text-center"></div>
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                        {leadStatuses.map((status) => (
                            <div key={status.id} className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-slate-100 items-center bg-white hover:bg-slate-50">
                                <div className="col-span-1 text-center cursor-move text-slate-400">⋮⋮</div>
                                <div className="col-span-6">
                                    <input 
                                        type="text" 
                                        value={status.name} 
                                        onChange={(e) => setLeadStatuses(leadStatuses.map(s => s.id === status.id ? {...s, name: e.target.value} : s))}
                                        className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:border-blue-500 outline-none" 
                                    />
                                </div>
                                <div className="col-span-2 text-center">
                                    <input 
                                        type="radio" 
                                        name="lead_default" 
                                        checked={status.default} 
                                        onChange={() => setLeadStatuses(leadStatuses.map(s => ({...s, default: s.id === status.id})))}
                                        className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500" 
                                    />
                                </div>
                                <div className="col-span-2 text-center">
                                    <input 
                                        type="checkbox" 
                                        checked={status.converted} 
                                        onChange={(e) => setLeadStatuses(leadStatuses.map(s => s.id === status.id ? {...s, converted: e.target.checked} : s))}
                                        className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500" 
                                    />
                                </div>
                                <div className="col-span-1 text-center">
                                    <button onClick={() => handleDeleteLeadStatus(status.id)} className="text-slate-400 hover:text-red-500 border border-slate-300 rounded-full p-1 w-7 h-7 flex items-center justify-center transition-colors">
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Opportunity Stages Section */}
            <div>
                <div className="flex justify-between items-end mb-2">
                    <h3 className="text-lg text-slate-600 font-light">Opportunity Stages <Info className="inline h-3 w-3 text-blue-500 mb-1 cursor-help" /></h3>
                    <button type="button" onClick={handleAddOppStage} className="text-blue-600 border border-blue-600 px-3 py-1 rounded text-sm font-medium hover:bg-blue-50">Add</button>
                </div>
                
                <div className="bg-slate-50 border border-slate-200 rounded-lg overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 px-4 py-2 bg-slate-100 text-xs font-semibold text-slate-500 border-b border-slate-200">
                        <div className="col-span-1 text-center"></div>
                        <div className="col-span-3">Stage Name</div>
                        <div className="col-span-3">Description</div>
                        <div className="col-span-3 text-center">Status</div>
                        <div className="col-span-1">Probability</div>
                        <div className="col-span-1 text-center"></div>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                        {oppStages.map((stage) => (
                            <div key={stage.id} className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-slate-100 items-center bg-white hover:bg-slate-50">
                                <div className="col-span-1 text-center cursor-move text-slate-400">⋮⋮</div>
                                <div className="col-span-3">
                                    <input 
                                        type="text" 
                                        value={stage.name} 
                                        onChange={(e) => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, name: e.target.value} : s))}
                                        className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:border-blue-500 outline-none" 
                                    />
                                </div>
                                <div className="col-span-3">
                                    <input 
                                        type="text" 
                                        value={stage.description} 
                                        onChange={(e) => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, description: e.target.value} : s))}
                                        className="w-full border border-slate-300 rounded px-3 py-1.5 text-sm focus:border-blue-500 outline-none" 
                                    />
                                </div>
                                <div className="col-span-3 flex justify-center">
                                    <div className="flex border border-slate-300 rounded overflow-hidden">
                                        <button 
                                            onClick={() => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, status: 'Open'} : s))}
                                            className={`px-2 py-1 text-xs font-medium ${stage.status === 'Open' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            Open
                                        </button>
                                        <div className="w-px bg-slate-300"></div>
                                        <button 
                                            onClick={() => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, status: 'Won'} : s))}
                                            className={`px-2 py-1 text-xs font-medium ${stage.status === 'Won' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            Won
                                        </button>
                                        <div className="w-px bg-slate-300"></div>
                                        <button 
                                            onClick={() => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, status: 'Lost'} : s))}
                                            className={`px-2 py-1 text-xs font-medium ${stage.status === 'Lost' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            Lost
                                        </button>
                                    </div>
                                </div>
                                <div className="col-span-1 relative">
                                    <input 
                                        type="number" 
                                        value={stage.probability} 
                                        onChange={(e) => setOppStages(oppStages.map(s => s.id === stage.id ? {...s, probability: parseInt(e.target.value)} : s))}
                                        className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm focus:border-blue-500 outline-none pr-4" 
                                    />
                                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">%</span>
                                </div>
                                <div className="col-span-1 text-center">
                                    <button onClick={() => handleDeleteOppStage(stage.id)} className="text-slate-400 hover:text-red-500 border border-slate-300 rounded-full p-1 w-7 h-7 flex items-center justify-center transition-colors">
                                        <Trash2 className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-center relative bg-white shrink-0">
          <h2 className="text-xl font-normal text-slate-800">Customize Your Sales Stages</h2>
          <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
             <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-white p-6">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
        </div>

        {/* Footer */}
        {step === 2 && (
            <div className="h-16 border-t border-slate-200 flex items-center px-6 bg-white shrink-0 justify-between">
                <button 
                    onClick={() => setStep(1)}
                    className="px-6 py-2 border border-slate-300 rounded-full text-slate-600 hover:bg-slate-50 transition-colors font-medium"
                >
                    Back
                </button>
                
                <div className="flex-1 px-12 flex items-center">
                    <div className="w-full h-1 bg-slate-200 rounded-full relative">
                         <div className="absolute left-0 top-0 h-full w-full bg-blue-600 rounded-full"></div>
                         <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                    </div>
                </div>

                <button 
                    onClick={onClose}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors"
                >
                    Done
                </button>
            </div>
        )}
      </div>
    </div>
  );
};
