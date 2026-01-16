
import React, { useState } from 'react';
import { 
  ChevronDown, Search, Plus, Phone, 
  Users, Zap
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const Sales: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'Leads' | 'Contacts'>('Leads');
  const { contacts } = useData();
  
  const leads = contacts.filter(c => c.status === 'Lead');
  const customers = contacts.filter(c => c.status === 'Customer');
  const currentList = activeSubTab === 'Leads' ? leads : customers;

  return (
    <div className="flex flex-col h-full bg-white font-sans overflow-hidden">
      {/* 1. Header with Simulation Button */}
      <div className="px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-800">Sales</h1>
        <button className="flex items-center gap-2 px-3 py-1.5 bg-[#f0f7ff] border border-blue-200 rounded text-[#0176d3] font-semibold hover:bg-blue-100 transition-colors text-sm">
          <Phone className="h-4 w-4 fill-current" />
          Simulate Call
        </button>
      </div>

      {/* 2. Tabs */}
      <div className="flex px-4 gap-8 relative">
        <button 
          onClick={() => setActiveSubTab('Leads')}
          className={`flex items-center gap-2 py-3 text-sm font-semibold transition-all relative ${
            activeSubTab === 'Leads' ? 'text-[#0176d3]' : 'text-slate-500'
          }`}
        >
          <Zap className="h-4 w-4" /> Leads
          {activeSubTab === 'Leads' && (
            <div className="absolute bottom-0 left-[-4px] right-[-4px] h-1 bg-[#0176d3] rounded-t-full"></div>
          )}
        </button>
        <button 
          onClick={() => setActiveSubTab('Contacts')}
          className={`flex items-center gap-2 py-3 text-sm font-semibold transition-all relative ${
            activeSubTab === 'Contacts' ? 'text-[#0176d3]' : 'text-slate-500'
          }`}
        >
          <Users className="h-4 w-4" /> Contacts
          {activeSubTab === 'Contacts' && (
            <div className="absolute bottom-0 left-[-4px] right-[-4px] h-1 bg-[#0176d3] rounded-t-full"></div>
          )}
        </button>
        <div className="flex-1 border-b border-slate-200"></div>
      </div>

      {/* 3. List Header (Secondary Action Area) */}
      <div className="p-4 border-b border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f97316] rounded flex items-center justify-center text-white shadow-sm">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-tight">Leads</p>
              <button className="flex items-center gap-1 text-xl font-bold text-slate-900">
                All Leads <ChevronDown className="h-4 w-4 text-slate-400" />
              </button>
            </div>
            <div className="ml-4 flex flex-col justify-end h-full">
              <span className="text-xs text-slate-400">{currentList.length} items</span>
            </div>
          </div>
          
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search this list..." 
              className="w-full pl-3 pr-8 py-1.5 border border-slate-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
            />
            <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          </div>
        </div>

        {/* Bulk Actions */}
        <div className="flex gap-2">
          <button className="px-3 py-1.5 border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50">
            Add to Campaign
          </button>
          <button className="px-3 py-1.5 border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50">
            Send Email
          </button>
          <button className="px-3 py-1.5 border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50">
            Change Owner
          </button>
        </div>
      </div>

      {/* 4. Empty State Content Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white overflow-y-auto">
        {currentList.length === 0 ? (
          <div className="flex flex-col items-center text-center max-w-sm animate-fade-in">
            {/* Custom SVG Illustration for Empty State */}
            <div className="w-48 h-40 mb-8 flex items-center justify-center">
               <svg viewBox="0 0 200 160" className="w-full h-full">
                  <rect x="40" y="40" width="120" height="80" rx="4" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
                  <rect x="40" y="40" width="120" height="20" rx="4" fill="#f1f5f9" />
                  <rect x="50" y="70" width="30" height="40" rx="2" fill="#fff" stroke="#e2e8f0" strokeWidth="1" />
                  <rect x="90" y="70" width="60" height="6" rx="1" fill="#e2e8f0" />
                  <rect x="90" y="82" width="50" height="6" rx="1" fill="#e2e8f0" />
                  <rect x="90" y="94" width="40" height="6" rx="1" fill="#e2e8f0" />
               </svg>
            </div>
            
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No leads yet</h3>
            <p className="text-slate-500 mb-8">
              Get started by adding your first lead.
            </p>
            
            <button className="bg-[#0176d3] hover:bg-blue-700 text-white px-8 py-2.5 rounded-md font-bold transition-all shadow-md">
              Add a Lead
            </button>
          </div>
        ) : (
          <div className="w-full h-full">
             <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold">
                   <tr>
                      <th className="px-4 py-2 border-b">Name</th>
                      <th className="px-4 py-2 border-b">Company</th>
                      <th className="px-4 py-2 border-b">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                   {currentList.map(c => (
                     <tr key={c.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-[#0176d3] font-medium">{c.name}</td>
                        <td className="px-4 py-3 text-slate-600">{c.company}</td>
                        <td className="px-4 py-3 text-slate-600">{c.status}</td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
        )}
      </div>
    </div>
  );
};
