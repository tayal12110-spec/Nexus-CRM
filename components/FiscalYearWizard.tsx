
import React, { useState } from 'react';
import { X } from 'lucide-react';

interface FiscalYearWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FiscalYearWizard: React.FC<FiscalYearWizardProps> = ({ isOpen, onClose }) => {
  const [startMonth, setStartMonth] = useState('January');
  const [basedOn, setBasedOn] = useState('ending');
  const [acknowledged, setAcknowledged] = useState(false);

  if (!isOpen) return null;

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-center relative bg-white shrink-0">
          <h2 className="text-xl font-normal text-slate-800">Fiscal Year</h2>
          <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
             <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
            <div className="mb-6">
                <label className="block text-sm text-slate-500 mb-1">Name</label>
                <div className="text-slate-800 font-medium">TAYAL IN TRADE</div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Fiscal Year Start Month</label>
                <div className="relative">
                    <select 
                        value={startMonth}
                        onChange={(e) => setStartMonth(e.target.value)}
                        className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none bg-white appearance-none"
                    >
                        {months.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Fiscal Year is Based On</label>
                <div className="space-y-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="basedOn" 
                            checked={basedOn === 'ending'} 
                            onChange={() => setBasedOn('ending')}
                            className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">The ending month</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input 
                            type="radio" 
                            name="basedOn" 
                            checked={basedOn === 'starting'} 
                            onChange={() => setBasedOn('starting')}
                            className="w-4 h-4 text-blue-600 border-slate-300 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-700">The starting month</span>
                    </label>
                </div>
            </div>

            <div className="bg-[#eef4ff] border border-[#cce4ff] rounded-md p-4 mb-4">
                <p className="text-sm text-slate-700 mb-4 leading-relaxed">
                    Changing the fiscal year shifts fiscal periods and impacts opportunities and forecasts across your organization. 
                    If your forecast periods are set to quarterly, adjusting the fiscal year start month will erase existing forecast adjustments and quotas. 
                    Consider exporting a data backup before implementing this change.
                </p>
                <label className="flex items-start gap-2 cursor-pointer">
                    <input 
                        type="checkbox" 
                        checked={acknowledged}
                        onChange={(e) => setAcknowledged(e.target.checked)}
                        className="mt-0.5 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">I acknowledge this change to fiscal year will take effect immediately.</span>
                </label>
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 flex justify-between items-center bg-white mt-auto">
            <button onClick={onClose} className="px-6 py-2 border border-slate-300 rounded-full text-slate-700 font-medium hover:bg-slate-50 transition-colors text-sm">
                Cancel
            </button>
            <button 
                onClick={onClose} 
                disabled={!acknowledged}
                className="px-8 py-2 bg-[#b3b3b3] text-white rounded-full font-medium text-sm shadow-sm disabled:cursor-not-allowed data-[active=true]:bg-blue-600 data-[active=true]:hover:bg-blue-700 transition-colors"
                data-active={acknowledged}
            >
                Save
            </button>
        </div>
      </div>
    </div>
  );
};
