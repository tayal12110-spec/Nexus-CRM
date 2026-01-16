
import React from 'react';
import { X, ChevronRight, Briefcase, Building2, Users, User, MessagesSquare } from 'lucide-react';

interface CustomFieldWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

const OBJECTS = [
  { id: 'opportunity', label: 'Opportunities', desc: 'Deals with current and potential customers' },
  { id: 'account', label: 'Accounts', desc: 'Companies you do business with' },
  { id: 'contact', label: 'Contacts', desc: 'People at the companies you do business with' },
  { id: 'lead', label: 'Leads', desc: 'Prospects interested in your products and services' },
  { id: 'case', label: 'Cases', desc: 'Customer issues that need support' },
];

export const CustomFieldWizard: React.FC<CustomFieldWizardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-[70vh] flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="h-auto py-6 border-b border-slate-200 flex flex-col items-center justify-center relative bg-white shrink-0">
          <h2 className="text-2xl font-normal text-slate-800 mb-1">New Custom Field</h2>
          <p className="text-slate-500 text-sm">Select where you'd like your new field to appear.</p>
          <button onClick={onClose} className="absolute right-4 top-4 text-slate-400 hover:text-slate-600">
             <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-white p-8">
            <div className="max-w-2xl mx-auto space-y-3">
                {OBJECTS.map((obj) => (
                    <div 
                        key={obj.id} 
                        className="group border border-slate-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md cursor-pointer transition-all bg-white flex items-center justify-between"
                        onClick={() => {/* Selection logic would go here in a real app */}}
                    >
                        <div className="flex flex-col">
                            <h3 className="text-lg font-normal text-slate-800 group-hover:text-blue-600">{obj.label}</h3>
                            <p className="text-sm text-slate-500">{obj.desc}</p>
                        </div>
                        <div className="text-slate-300 group-hover:text-blue-500 transition-colors">
                            <ChevronRight className="h-6 w-6" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 max-w-2xl mx-auto">
                 <p className="text-xs text-slate-500">
                    Your new field will appear on all record pages for the selected object.
                 </p>
                 <p className="text-xs text-slate-500 mt-1">
                    To limit who sees certain fields, <a href="#" className="text-blue-600 hover:underline">go to Advanced Setup.</a>
                 </p>
            </div>
        </div>

        {/* Footer */}
        <div className="h-16 border-t border-slate-200 flex items-center px-6 bg-white shrink-0 justify-between">
             <div className="flex-1 flex items-center justify-center px-12">
                 <div className="w-full max-w-md h-1 bg-slate-200 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-1/4 bg-blue-600 rounded-full"></div>
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                      <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-300 rounded-full"></div>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-slate-300 rounded-full"></div>
                 </div>
             </div>
             
             <button 
                onClick={onClose}
                className="px-6 py-2 bg-slate-200 text-slate-500 rounded-full font-medium hover:bg-slate-300 transition-colors"
             >
                Next
             </button>
        </div>

      </div>
    </div>
  );
};
