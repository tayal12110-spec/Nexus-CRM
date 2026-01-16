
import React from 'react';
import { X } from 'lucide-react';

interface BusinessDetailsWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BusinessDetailsWizard: React.FC<BusinessDetailsWizardProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-center relative bg-white shrink-0">
          <h2 className="text-xl font-normal text-slate-800">Business Details</h2>
          <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
             <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
            <h3 className="text-slate-500 text-sm mb-4">General Information</h3>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        <span className="text-red-500 mr-0.5">*</span>Company Name
                    </label>
                    <input type="text" defaultValue="TAYAL IN TRADE" className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone Number
                    </label>
                    <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
                </div>
            </div>

            <h3 className="text-slate-700 text-sm font-semibold mb-2">Address</h3>
            
            <div className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Country</label>
                    <div className="relative">
                        <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none bg-white appearance-none">
                            <option>India</option>
                            <option>United States</option>
                            <option>Canada</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Street</label>
                    <textarea className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none h-20 resize-none"></textarea>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
                    <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">Zip / Postal Code</label>
                        <input type="text" className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none" />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">State / Province</label>
                        <div className="relative">
                            <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none bg-white appearance-none">
                                <option>--None--</option>
                                <option>Delhi</option>
                                <option>Maharashtra</option>
                                <option>Karnataka</option>
                            </select>
                             <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 flex justify-between items-center bg-white">
            <button onClick={onClose} className="px-6 py-2 border border-slate-300 rounded-full text-slate-700 font-medium hover:bg-slate-50 transition-colors text-sm">
                Cancel
            </button>
            <button onClick={onClose} className="px-8 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors text-sm shadow-sm">
                Save
            </button>
        </div>
      </div>
    </div>
  );
};
