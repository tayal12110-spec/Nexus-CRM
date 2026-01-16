
import React, { useState } from 'react';
import { 
  ArrowLeft, Search, User, Zap, LayoutList, 
  ChevronRight, List, Calendar, HelpCircle
} from 'lucide-react';

interface TemplatesProps {
  onBack: () => void;
}

export const Templates: React.FC<TemplatesProps> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState('My templates');

  const categories = ['My templates', 'Featured', 'Productivity', 'Personal', 'Work'];

  return (
    <div className="flex flex-col h-full bg-[#1a1c1d] text-white overflow-y-auto font-sans">
      {/* Header */}
      <div className="h-16 px-4 flex items-center gap-6 shrink-0 border-b border-white/5">
        <button onClick={onBack} className="p-1 hover:bg-white/10 rounded-full transition-colors">
          <ArrowLeft className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold">Templates</h1>
      </div>

      <div className="px-4 py-4 space-y-6 max-w-2xl mx-auto w-full">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search templates"
            className="w-full bg-[#2a2c2d] border-none rounded-full py-3 pl-12 pr-4 text-[15px] text-white placeholder:text-slate-500 focus:ring-1 focus:ring-slate-700 outline-none"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeCategory === cat 
                  ? 'bg-[#de4c4a] text-white' 
                  : 'bg-transparent border border-slate-700 text-slate-300 hover:bg-white/5'
              }`}
            >
              {cat === 'My templates' && <User className="h-4 w-4" />}
              {cat === 'Featured' && <Zap className="h-4 w-4" />}
              {cat === 'Productivity' && <LayoutList className="h-4 w-4" />}
              {cat}
            </button>
          ))}
        </div>

        {/* Learn More Card */}
        <div className="bg-[#2a2c2d]/50 border border-white/5 rounded-2xl p-8 flex flex-col items-center text-center space-y-4">
          <div className="w-24 h-24 bg-slate-800 rounded-full flex items-center justify-center">
            <HelpCircle className="h-12 w-12 text-slate-500" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-bold">Learn more</h2>
            <p className="text-sm text-slate-400">Find out more about how to use templates in NexusCRM.</p>
          </div>
        </div>

        {/* Popular Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Popular</h3>
            <button className="text-slate-400 hover:text-white">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pb-12">
            {/* Weekly Review Card */}
            <div className="bg-[#2b2521] border border-white/5 rounded-2xl p-4 space-y-6 group cursor-pointer hover:bg-[#3d332d] transition-colors h-72 flex flex-col justify-between">
              <div className="flex justify-center relative pt-4">
                 <div className="w-24 h-24 bg-[#3d332d] rounded-full absolute -top-2" />
                 <div className="relative z-10 bg-white rounded-md p-1 w-20 h-16 shadow-lg rotate-[-5deg]">
                    <div className="h-3 bg-[#a5d6a7] w-full rounded-t-sm" />
                    <div className="flex items-center justify-center h-10 text-[#2e7d32] font-bold text-2xl">7</div>
                 </div>
                 <div className="absolute top-0 right-8 text-orange-200 opacity-40 animate-pulse">✦</div>
                 <div className="absolute bottom-4 left-6 text-orange-200 opacity-40">✦</div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-[15px]">Weekly Review</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">Start reviewing your tasks every week with...</p>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300 pt-1">
                  <List className="h-3.5 w-3.5" />
                  <span>List</span>
                </div>
              </div>
            </div>

            {/* Project Tracker Card */}
            <div className="bg-[#202728] border border-white/5 rounded-2xl p-4 space-y-6 group cursor-pointer hover:bg-[#2d3638] transition-colors h-72 flex flex-col justify-between">
              <div className="flex justify-center relative pt-4">
                 <div className="w-24 h-24 bg-[#2d3638] rounded-full absolute -top-2" />
                 <div className="relative z-10 flex items-center justify-center h-20">
                    <div className="w-14 h-14 bg-[#546e7a] rounded-sm transform rotate-45 flex items-center justify-center">
                       <div className="w-10 h-10 border-2 border-white/20 rounded-sm" />
                    </div>
                    <div className="absolute w-12 h-1 bg-yellow-500 rounded-full rotate-[120deg] right-4" />
                 </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-[15px]">Project Tracker</h4>
                <p className="text-[11px] text-slate-400 line-clamp-2">A central, organized place to keep track of...</p>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-300 pt-1">
                  <List className="h-3.5 w-3.5" />
                  <span>List</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
