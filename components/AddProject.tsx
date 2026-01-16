
import React, { useState } from 'react';
import { 
  ArrowLeft, Check, List, Orbit, AlignLeft, 
  Lock, Heart, Layout as LayoutIcon, Kanban, Calendar
} from 'lucide-react';

interface AddProjectProps {
  onBack: () => void;
  onSave: (project: any) => void;
}

export const AddProject: React.FC<AddProjectProps> = ({ onBack, onSave }) => {
  const [name, setName] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedLayout, setSelectedLayout] = useState<'list' | 'board' | 'calendar'>('list');

  const settings = [
    { icon: List, label: 'Color', value: 'Charcoal' },
    { icon: Orbit, label: 'Workspace', value: 'My Projects' },
    { icon: AlignLeft, label: 'Parent project', value: 'No parent' },
    { icon: Lock, label: 'Access', value: 'Restricted' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#1a1c1d] text-white overflow-y-auto font-sans">
      {/* Header */}
      <div className="h-16 px-4 flex items-center justify-between shrink-0 border-b border-white/5">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-xl font-bold">Add project</h1>
        </div>
        <button 
          onClick={() => onSave({ name, isFavorite, layout: selectedLayout })}
          className="p-2 text-slate-200 hover:text-white transition-colors"
        >
          <Check className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 px-4 py-6 space-y-8 max-w-2xl mx-auto w-full">
        {/* Name Input */}
        <div className="space-y-1">
          <div className="border border-slate-700 rounded-lg p-4 bg-transparent focus-within:border-slate-500 transition-colors">
            <textarea 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="w-full bg-transparent border-none outline-none text-lg text-white placeholder:text-slate-500 resize-none min-h-[60px]"
              maxLength={120}
            />
          </div>
          <div className="text-[11px] text-slate-500 text-right">{name.length}/120</div>
        </div>

        {/* Settings List */}
        <div className="space-y-6 px-1">
          {settings.map((item, idx) => (
            <div key={idx} className="flex items-center gap-5 cursor-pointer group">
              <item.icon className="h-5 w-5 text-slate-400 group-hover:text-white" />
              <div className="flex-1">
                <h4 className="text-[15px] text-white">{item.label}</h4>
                <p className="text-[13px] text-slate-500">{item.value}</p>
              </div>
            </div>
          ))}

          {/* Favorite Toggle */}
          <div className="flex items-center gap-5 cursor-pointer group">
            <Heart className="h-5 w-5 text-slate-400 group-hover:text-white" />
            <div className="flex-1">
              <h4 className="text-[15px] text-white">Favorite</h4>
            </div>
            <div 
              onClick={() => setIsFavorite(!isFavorite)}
              className={`w-10 h-6 rounded-full p-1 transition-colors relative ${isFavorite ? 'bg-[#de4c4a]' : 'bg-slate-700'}`}
            >
               <div className={`w-4 h-4 bg-white rounded-full transition-transform ${isFavorite ? 'translate-x-4' : 'translate-x-0'}`} />
            </div>
          </div>
        </div>

        {/* Layout Selection */}
        <div className="space-y-4 pt-4">
          <h3 className="text-[15px] font-bold text-white">Layout</h3>
          
          <div className="grid grid-cols-3 gap-6">
            {/* List Layout */}
            <div className="flex flex-col items-center gap-3">
              <div 
                onClick={() => setSelectedLayout('list')}
                className={`w-16 h-24 rounded-lg border-2 flex flex-col p-2 gap-1.5 transition-all cursor-pointer ${selectedLayout === 'list' ? 'border-[#de4c4a] bg-[#de4c4a]/10' : 'border-slate-700 bg-slate-800/30'}`}
              >
                <div className="h-1 w-full bg-slate-600 rounded-full" />
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#de4c4a]" /><div className="h-1 flex-1 bg-slate-600 rounded-full" /></div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#de4c4a]" /><div className="h-1 flex-1 bg-slate-600 rounded-full" /></div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#de4c4a]" /><div className="h-1 flex-1 bg-slate-600 rounded-full" /></div>
                <div className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-[#de4c4a]" /><div className="h-1 flex-1 bg-slate-600 rounded-full" /></div>
              </div>
              <span className={`text-[13px] ${selectedLayout === 'list' ? 'text-[#de4c4a] font-medium' : 'text-slate-400'}`}>List</span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedLayout === 'list' ? 'border-[#de4c4a]' : 'border-slate-600'}`}>
                {selectedLayout === 'list' && <div className="w-2.5 h-2.5 rounded-full bg-[#de4c4a]" />}
              </div>
            </div>

            {/* Board Layout */}
            <div className="flex flex-col items-center gap-3">
              <div 
                onClick={() => setSelectedLayout('board')}
                className={`w-16 h-24 rounded-lg border-2 flex flex-col p-2 gap-1.5 transition-all cursor-pointer ${selectedLayout === 'board' ? 'border-[#de4c4a] bg-[#de4c4a]/10' : 'border-slate-700 bg-slate-800/30'}`}
              >
                <div className="flex gap-1 h-1.5">
                   <div className="flex-1 bg-slate-600 rounded-full" />
                   <div className="flex-1 bg-slate-600 rounded-full" />
                </div>
                <div className="flex gap-1 flex-1">
                   <div className="flex-1 flex flex-col gap-1">
                      <div className="h-3 bg-slate-700 rounded-sm" />
                      <div className="h-3 bg-slate-700 rounded-sm" />
                   </div>
                   <div className="flex-1 flex flex-col gap-1">
                      <div className="h-3 bg-slate-700 rounded-sm" />
                      <div className="h-3 bg-slate-700 rounded-sm" />
                   </div>
                </div>
              </div>
              <span className={`text-[13px] ${selectedLayout === 'board' ? 'text-[#de4c4a] font-medium' : 'text-slate-400'}`}>Board</span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedLayout === 'board' ? 'border-[#de4c4a]' : 'border-slate-600'}`}>
                {selectedLayout === 'board' && <div className="w-2.5 h-2.5 rounded-full bg-[#de4c4a]" />}
              </div>
            </div>

            {/* Calendar Layout */}
            <div className="flex flex-col items-center gap-3">
              <div 
                onClick={() => setSelectedLayout('calendar')}
                className={`w-16 h-24 rounded-lg border-2 flex flex-col p-2 gap-1.5 transition-all cursor-pointer ${selectedLayout === 'calendar' ? 'border-[#de4c4a] bg-[#de4c4a]/10' : 'border-slate-700 bg-slate-800/30'}`}
              >
                 <div className="h-1 w-full bg-slate-600 rounded-full" />
                 <div className="grid grid-cols-4 gap-1">
                    {Array.from({length: 12}).map((_, i) => (
                      <div key={i} className="h-2 w-full bg-slate-700 rounded-sm" />
                    ))}
                 </div>
              </div>
              <span className={`text-[13px] ${selectedLayout === 'calendar' ? 'text-[#de4c4a] font-medium' : 'text-slate-400'}`}>Calendar</span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedLayout === 'calendar' ? 'border-[#de4c4a]' : 'border-slate-600'}`}>
                {selectedLayout === 'calendar' && <div className="w-2.5 h-2.5 rounded-full bg-[#de4c4a]" />}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
