
import React from 'react';
import { X, ExternalLink, FileEdit, ChevronsRight, UserPlus, Building2, Clock, CreditCard } from 'lucide-react';

interface QuickSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFields: () => void;
  onOpenSalesStages: () => void;
  onOpenUsers: () => void;
  onOpenBusinessDetails: () => void;
  onOpenFiscalYear: () => void;
  onNavigateBilling: () => void;
}

export const QuickSettings: React.FC<QuickSettingsProps> = ({ 
  isOpen, onClose, 
  onOpenFields, onOpenSalesStages, onOpenUsers, onOpenBusinessDetails,
  onOpenFiscalYear, onNavigateBilling
}) => {
  if (!isOpen) return null;

  return (
    <div className="absolute top-full right-0 mt-4 w-80 bg-white shadow-xl border border-slate-200 rounded-lg z-50 animate-fade-in origin-top-right">
      <div className="flex items-center justify-between p-4 border-b border-slate-100">
        <h2 className="text-xl font-normal text-slate-800">Quick Settings</h2>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="h-5 w-5" />
        </button>
      </div>
      
      <div className="p-4 max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
        <button className="w-full border border-[#0176d3] text-[#0176d3] font-medium py-2 rounded-full hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 mb-6 text-sm">
            Open Advanced Setup <ExternalLink className="h-4 w-4" />
        </button>

        <div className="space-y-6">
            <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-3">Customization</h3>
                <div className="space-y-4">
                    <div 
                        onClick={() => { onClose(); onOpenFields(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                        <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <FileEdit className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline">Fields</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Create a custom input field.</p>
                        </div>
                    </div>
                    <div 
                        onClick={() => { onClose(); onOpenSalesStages(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                         <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <ChevronsRight className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline">Sales Stages</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Customize stages to match your process.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide mb-3">Company</h3>
                <div className="space-y-4">
                    <div 
                        onClick={() => { onClose(); onOpenUsers(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                        <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <UserPlus className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline">Users</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Add and manage users.</p>
                        </div>
                    </div>
                    <div 
                        onClick={() => { onClose(); onOpenBusinessDetails(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                         <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline">Business Details</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Update your company name and contact info.</p>
                        </div>
                    </div>
                    <div 
                        onClick={() => { onClose(); onOpenFiscalYear(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                         <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <Clock className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline">Fiscal Year</h4>
                            <p className="text-xs text-slate-500 mt-0.5">Set the fiscal year for your organization.</p>
                        </div>
                    </div>
                    <div 
                        onClick={() => { onClose(); onNavigateBilling(); }}
                        className="flex gap-3 cursor-pointer group items-start"
                    >
                         <div className="w-9 h-9 rounded-full bg-[#0176d3] flex items-center justify-center text-white shrink-0 shadow-sm mt-0.5">
                            <CreditCard className="h-5 w-5" />
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-[#0176d3] group-hover:underline flex items-center gap-1">Billing and Purchases <ExternalLink className="h-3 w-3" /></h4>
                            <p className="text-xs text-slate-500 mt-0.5">Manage your subscription with Your Account.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};
