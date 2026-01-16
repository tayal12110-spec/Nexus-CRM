
import React, { useState } from 'react';
import { Clock, HelpCircle } from 'lucide-react';

interface ReminderPickerProps {
  onAdd: (reminder: string) => void;
  onClose: () => void;
}

export const ReminderPicker: React.FC<ReminderPickerProps> = ({ onAdd, onClose }) => {
  const [activeTab, setActiveTab] = useState<'datetime' | 'before'>('datetime');
  const [time, setTime] = useState('16:30');

  return (
    <div 
        className="w-[280px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden font-sans text-sm animate-in fade-in zoom-in-95 duration-100 origin-top-right z-[60]"
        onClick={(e) => e.stopPropagation()}
    >
        <div className="p-3 pb-0">
            <h3 className="font-bold text-slate-800 mb-3">Reminders</h3>
            <div className="flex bg-slate-100 p-1 rounded-lg mb-4">
                <button 
                    onClick={() => setActiveTab('datetime')}
                    className={`flex-1 py-1.5 text-center rounded-md text-xs font-medium transition-colors ${activeTab === 'datetime' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Date & time
                </button>
                <button 
                    onClick={() => setActiveTab('before')}
                    className={`flex-1 py-1.5 text-center rounded-md text-xs font-medium transition-colors ${activeTab === 'before' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
                >
                    Before task
                </button>
            </div>

            {activeTab === 'datetime' ? (
                <div className="space-y-4">
                    <div className="border border-slate-300 rounded px-3 py-2 flex items-center gap-2 hover:border-slate-400 transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                        <Clock className="h-4 w-4 text-slate-400" />
                        <input 
                            type="time" 
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="flex-1 outline-none text-slate-700 font-medium bg-transparent w-full"
                            autoFocus
                        />
                    </div>
                    
                    <div className="text-xs text-slate-500 leading-relaxed">
                        Enable automatic reminders in <span className="text-[#de4c4a] underline cursor-pointer">Settings</span> to get notified at a task's scheduled time.
                    </div>
                </div>
            ) : (
                <div className="h-32 flex items-center justify-center text-slate-400 text-xs">
                    Options for 'Before task' reminders...
                </div>
            )}
        </div>

        <div className="p-3 flex justify-between items-center mt-2">
            <HelpCircle className="h-4 w-4 text-slate-400 cursor-pointer hover:text-slate-600" />
            <button 
                onClick={() => { onAdd(time); onClose(); }}
                className="bg-[#d1453b] hover:bg-[#b9382e] text-white font-semibold py-1.5 px-4 rounded text-sm transition-colors shadow-sm"
            >
                Add reminder
            </button>
        </div>
    </div>
  );
};
