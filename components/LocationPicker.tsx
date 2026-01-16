
import React, { useState } from 'react';
import { MapPin, HelpCircle } from 'lucide-react';

interface LocationPickerProps {
  onAdd: (location: string) => void;
  onClose: () => void;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ onAdd, onClose }) => {
  const [location, setLocation] = useState('');

  return (
    <div 
        className="w-[280px] bg-white rounded-lg shadow-2xl border border-slate-200 overflow-hidden font-sans text-sm animate-in fade-in zoom-in-95 duration-100 origin-top-right z-[60]"
        onClick={(e) => e.stopPropagation()}
    >
        <div className="p-4 space-y-4">
            <h3 className="font-bold text-slate-800">Location</h3>
            
            <div className="border border-slate-300 rounded px-3 py-2 flex items-center gap-2 hover:border-slate-400 transition-colors focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <MapPin className="h-4 w-4 text-slate-400" />
                <input 
                    type="text" 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Type location"
                    className="flex-1 outline-none text-slate-700 bg-transparent w-full"
                    autoFocus
                />
            </div>

            <p className="text-slate-500 text-xs">
                Get reminded when you arrive or leave a location.
            </p>

            {/* Custom SVG Illustration mimicking the screenshot */}
            <div className="flex justify-center py-4">
                <svg width="120" height="100" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Alarm Bells */}
                    <path d="M35 30C35 30 30 20 40 15C50 10 55 25 55 25" fill="#fca5a5" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
                    <path d="M85 30C85 30 90 20 80 15C70 10 65 25 65 25" fill="#fca5a5" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
                    {/* Clock Body */}
                    <circle cx="60" cy="55" r="30" fill="#e2e8f0" opacity="0.5" />
                    <circle cx="60" cy="55" r="25" fill="white" stroke="#94a3b8" strokeWidth="1" />
                    {/* Clock Hands */}
                    <path d="M60 55L60 40" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                    <path d="M60 55L70 45" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                    {/* Legs */}
                    <path d="M45 80L40 90" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    <path d="M75 80L80 90" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
                    {/* Background Blobs */}
                    <path d="M20 60 Q10 50 20 40" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
                    <path d="M100 60 Q110 50 100 40" stroke="#f1f5f9" strokeWidth="4" strokeLinecap="round" />
                </svg>
            </div>
        </div>

        <div className="p-3 flex justify-between items-center mt-2">
            <HelpCircle className="h-4 w-4 text-slate-400 cursor-pointer hover:text-slate-600" />
            <button 
                onClick={() => { onAdd(location || 'Current Location'); onClose(); }}
                className="bg-[#ec8d86] hover:bg-[#e07b74] text-white font-semibold py-1.5 px-4 rounded text-sm transition-colors shadow-sm"
            >
                Add location
            </button>
        </div>
    </div>
  );
};
