
import React, { useState } from 'react';
import { ArrowLeft, Check, List } from 'lucide-react';

interface AddFolderProps {
  onBack: () => void;
  onSave: (folder: { name: string }) => void;
}

export const AddFolder: React.FC<AddFolderProps> = ({ onBack, onSave }) => {
  const [name, setName] = useState('');

  return (
    <div className="flex flex-col h-full bg-[#1a1c1d] text-white overflow-y-auto font-sans">
      {/* Header */}
      <div className="h-16 px-4 flex items-center justify-between shrink-0 border-b border-white/5">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold">Add folder</h1>
        </div>
        <button 
          onClick={() => onSave({ name })}
          className="p-2 text-slate-200 hover:text-white transition-colors"
        >
          <Check className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 px-4 py-8 space-y-10 max-w-2xl mx-auto w-full">
        {/* Name Input with Floating Label Style */}
        <div className="space-y-1 relative">
          <div className="absolute -top-2.5 left-3 bg-[#1a1c1d] px-1.5 text-[12px] text-[#de4c4a] font-medium z-10">
            Name
          </div>
          <div className="border border-[#de4c4a] rounded-lg p-4 bg-transparent transition-colors">
            <textarea 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-lg text-white placeholder:text-slate-700 resize-none min-h-[60px]"
              maxLength={120}
              autoFocus
            />
          </div>
          <div className="text-[12px] text-slate-500 text-right mt-1">
            {name.length}/120
          </div>
        </div>

        {/* Include projects Row */}
        <div className="flex items-start gap-5 cursor-pointer group px-1">
          <List className="h-6 w-6 text-slate-400 group-hover:text-white mt-1" />
          <div className="flex-1 border-b border-white/5 pb-6">
            <h4 className="text-[17px] text-slate-200">Include projects</h4>
            <p className="text-[14px] text-slate-500">Select</p>
          </div>
        </div>

        {/* Info Text */}
        <div className="px-1 pt-2">
          <p className="text-[15px] text-slate-400 leading-relaxed">
            Organize your projects into folders. <span className="text-[#de4c4a] cursor-pointer hover:underline">Learn more</span>
          </p>
        </div>
      </div>
    </div>
  );
};
