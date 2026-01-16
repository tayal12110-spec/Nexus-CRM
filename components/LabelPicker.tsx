
import React, { useState } from 'react';
import { Tag, Check, Plus } from 'lucide-react';

interface LabelPickerProps {
  selectedLabels?: string[];
  onToggle: (label: string) => void;
  onClose: () => void;
}

const PREDEFINED_LABELS = [
  { name: 'personal', color: 'text-slate-500' },
  { name: 'work', color: 'text-red-500' },
  { name: 'Urgent', color: 'text-slate-500' },
  { name: 'Important', color: 'text-slate-500' },
  { name: 'deepwork', color: 'text-slate-500' },
  { name: 'Communications', color: 'text-blue-500' },
  { name: 'Admin', color: 'text-green-600' },
  { name: 'Chores', color: 'text-green-600' },
  { name: 'next', color: 'text-slate-500' },
];

export const LabelPicker: React.FC<LabelPickerProps> = ({ selectedLabels = [], onToggle, onClose }) => {
  const [search, setSearch] = useState('');

  const filteredLabels = PREDEFINED_LABELS.filter(l => l.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="w-[250px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden font-sans text-sm animate-in fade-in zoom-in-95 duration-100 origin-top-right z-[60]">
      <div className="p-3 border-b border-slate-100 bg-[#fafafa] flex justify-between items-center">
          <span className="font-semibold text-slate-700">Labels</span>
          <button className="text-xl text-slate-400 font-light hover:text-slate-600 leading-none">+</button>
      </div>
      
      <div className="p-2">
        <input 
          type="text" 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Type a label"
          className="w-full border border-slate-200 rounded px-3 py-1.5 text-sm focus:ring-1 focus:ring-slate-300 outline-none mb-2"
          autoFocus
        />
        
        <div className="max-h-60 overflow-y-auto custom-scrollbar">
          {filteredLabels.map(label => {
            const isSelected = selectedLabels.includes(label.name);
            return (
              <div 
                key={label.name} 
                onClick={() => onToggle(label.name)}
                className="flex items-center justify-between p-2 hover:bg-slate-50 rounded cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <Tag className={`h-4 w-4 ${label.color} rotate-90`} />
                  <span className="text-slate-700">{label.name}</span>
                </div>
                {/* Checkbox Representation */}
                <div className={`w-4 h-4 border rounded flex items-center justify-center transition-colors ${isSelected ? 'bg-slate-600 border-slate-600' : 'border-slate-400 bg-white'}`}>
                    {isSelected && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                </div>
              </div>
            );
          })}

          {filteredLabels.length === 0 && search.trim() !== '' && (
            <div className="pt-1">
                <div className="text-slate-500 text-xs px-2 pb-2">Label not found</div>
                <button 
                    onClick={() => { onToggle(search); setSearch(''); }}
                    className="flex items-center gap-2 p-2 w-full hover:bg-slate-50 rounded cursor-pointer text-slate-700 transition-colors"
                >
                    <Plus className="h-4 w-4 text-slate-500" />
                    <span className="font-medium">Create "{search}"</span>
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
