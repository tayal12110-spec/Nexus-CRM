
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { 
  Search, ChevronDown, Pin, Settings, 
  RotateCw, Filter, LayoutGrid, Building2,
  ArrowUp, ArrowDown, Plus, Download, Tag, X, Check,
  PieChart, Pencil, List, Columns, Kanban, MoreHorizontal
} from 'lucide-react';
import { Account } from '../types';
import { AccountImportWizard } from './AccountImportWizard';

const PREDEFINED_TAGS = ["Key Account", "Partner", "Competitor", "Vendor"];

type ViewMode = 'table' | 'kanban' | 'split';

export const Accounts: React.FC = () => {
  const { accounts, addAccount, updateAccountTags } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{key: keyof Account, direction: 'asc' | 'desc'} | null>(null);
  
  // View State
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDisplayOpen, setIsDisplayOpen] = useState(false);

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false);
  const [isImportWizardOpen, setIsImportWizardOpen] = useState(false);
  
  // Label State
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [customTag, setCustomTag] = useState('');
  
  // New Account State
  const [newAccount, setNewAccount] = useState({
    name: '',
    phone: '',
    website: '',
    ownerAlias: 'TTIT',
    industry: 'Technology'
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentView, setCurrentView] = useState('Recently Viewed');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sort
  const handleSort = (key: keyof Account) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filter & Sort
  const processedAccounts = useMemo(() => {
    let data = [...accounts];
    if (searchTerm) {
        const lowerTerm = searchTerm.toLowerCase();
        data = data.filter(a => 
            a.name.toLowerCase().includes(lowerTerm) ||
            a.ownerAlias.toLowerCase().includes(lowerTerm) ||
            a.phone.includes(lowerTerm)
        );
    }
    if (sortConfig) {
        data.sort((a, b) => {
            const aValue = String(a[sortConfig.key] || '').toLowerCase();
            const bValue = String(b[sortConfig.key] || '').toLowerCase();
            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }
    return data;
  }, [accounts, searchTerm, sortConfig]);

  // Kanban Data Grouping
  const kanbanGroups = useMemo(() => {
    const groups: Record<string, Account[]> = {
      'Technology': [],
      'Software': [],
      'Finance': [],
      'Healthcare': [],
      'Other': []
    };
    
    processedAccounts.forEach(acc => {
      const ind = acc.industry && groups[acc.industry] ? acc.industry : 'Other';
      groups[ind].push(acc);
    });
    return groups;
  }, [processedAccounts]);

  // Selection
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(new Set(processedAccounts.map(a => a.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedIds(newSelected);
  };

  // Create Account
  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccount.name) {
        showToast("Account Name is required");
        return;
    }
    addAccount(newAccount);
    setNewAccount({ name: '', phone: '', website: '', ownerAlias: 'TTIT', industry: 'Technology' });
    setIsModalOpen(false);
    showToast(`Account "${newAccount.name}" created.`);
  };

  // Import Handler
  const handleImportAccounts = (newAccounts: Omit<Account, 'id'>[]) => {
    newAccounts.forEach(acc => addAccount(acc));
    showToast(`Successfully imported ${newAccounts.length} accounts.`);
    setIsImportWizardOpen(false);
  };

  // Labels
  const confirmAssignLabels = () => {
    const tagsToAssign = Array.from(selectedTags);
    if (customTag.trim()) tagsToAssign.push(customTag.trim());

    if (tagsToAssign.length === 0) {
      showToast("Please select or enter a label.");
      return;
    }

    if (selectedIds.size === 0) {
      showToast("No accounts selected.");
      return;
    }

    updateAccountTags(Array.from(selectedIds), tagsToAssign);
    showToast(`Assigned ${tagsToAssign.length} label(s) to ${selectedIds.size} accounts.`);
    setIsLabelModalOpen(false);
    setSelectedTags(new Set());
    setCustomTag('');
    setSelectedIds(new Set());
  };

  const toggleTagSelection = (tag: string) => {
    const next = new Set(selectedTags);
    if (next.has(tag)) next.delete(tag);
    else next.add(tag);
    setSelectedTags(next);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("List updated.");
    }, 1000);
  };

  const renderTableView = () => (
    <table className="w-full text-left text-sm border-collapse min-w-[800px]">
         <thead className="bg-[#fafaf9] text-slate-600 sticky top-0 z-10 border-b border-slate-200 shadow-sm">
             <tr>
                 <th className="px-4 py-2 w-10 text-center text-slate-400 font-medium"></th>
                 <th className="px-2 py-2 w-12 text-center font-medium">
                     <div className="flex items-center justify-center h-full">
                        <input type="checkbox" className="w-4 h-4 border-slate-300 rounded focus:ring-blue-500 cursor-pointer accent-blue-600"
                          onChange={handleSelectAll} checked={processedAccounts.length > 0 && selectedIds.size === processedAccounts.length} />
                     </div>
                 </th>
                 {[
                   { key: 'name', label: 'Account Name' },
                   { key: 'phone', label: 'Phone' },
                   { key: 'ownerAlias', label: 'Account Owner Alias' },
                   { key: 'industry', label: 'Industry' },
                 ].map((col) => (
                   <th key={col.key} onClick={() => handleSort(col.key as keyof Account)} className="px-3 py-2 font-semibold text-[13px] hover:text-slate-900 cursor-pointer group border-r border-transparent hover:border-slate-200 bg-[#fafaf9] transition-colors select-none">
                       <div className="flex items-center justify-between">
                           {col.label} 
                           <span className="flex items-center">
                              {sortConfig?.key === col.key ? (
                                sortConfig.direction === 'asc' ? <ArrowUp className="h-3 w-3 text-blue-600" /> : <ArrowDown className="h-3 w-3 text-blue-600" />
                              ) : (
                                <ChevronDown className="h-3 w-3 opacity-0 group-hover:opacity-100 text-slate-400" />
                              )}
                           </span>
                       </div>
                   </th>
                 ))}
                 <th className="px-2 w-10"></th>
             </tr>
         </thead>
         <tbody className="divide-y divide-slate-100 bg-white">
             {processedAccounts.length > 0 ? (
                processedAccounts.map((account, index) => (
                    <tr key={account.id} className={`group transition-colors ${selectedIds.has(account.id) ? 'bg-blue-50 hover:bg-blue-100' : 'hover:bg-slate-50'}`}>
                        <td className="px-4 py-2 text-center text-slate-500 text-xs">{index + 1}</td>
                        <td className="px-2 py-2 text-center">
                             <div className="flex items-center justify-center h-full">
                               <input type="checkbox" className="w-4 h-4 border-slate-300 rounded focus:ring-blue-500 cursor-pointer accent-blue-600"
                                 checked={selectedIds.has(account.id)} onChange={() => handleSelectRow(account.id)} />
                             </div>
                        </td>
                        <td className="px-3 py-2.5">
                            <a href="#" onClick={(e) => {e.preventDefault(); showToast(`Opening ${account.name}`);}} className="text-[#0176d3] hover:underline font-medium text-[13px] block">{account.name}</a>
                            {account.tags && account.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1 mt-1">
                                    {account.tags.map(tag => (
                                        <span key={tag} className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </td>
                        <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                            {account.phone || '-'}
                        </td>
                        <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                            {account.ownerAlias}
                        </td>
                        <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                            {account.industry || '-'}
                        </td>
                        <td className="px-2 py-2.5 text-right relative">
                            <button onClick={() => showToast("Options menu")} className="p-1 border border-transparent rounded text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-white hover:border-slate-300 hover:text-blue-600 hover:shadow-sm transition-all">
                                <ChevronDown className="h-3 w-3" />
                            </button>
                        </td>
                    </tr>
                ))
             ) : (
                <tr><td colSpan={7} className="text-center py-12 text-slate-500">No accounts found.</td></tr>
             )}
         </tbody>
    </table>
  );

  const renderKanbanView = () => (
    <div className="flex h-full overflow-x-auto p-4 gap-4 bg-slate-100">
      {Object.entries(kanbanGroups).map(([groupName, items]: [string, Account[]]) => (
        <div key={groupName} className="flex-shrink-0 w-72 flex flex-col h-full rounded-lg bg-slate-200/50">
          <div className="p-3 font-semibold text-slate-700 flex justify-between items-center bg-slate-200 rounded-t-lg border-b border-slate-300">
            <span>{groupName}</span>
            <span className="text-xs bg-slate-300 px-2 py-0.5 rounded-full text-slate-600">{items.length}</span>
          </div>
          <div className="p-2 flex-1 overflow-y-auto space-y-2">
            {items.map(acc => (
              <div key={acc.id} className="bg-white p-3 rounded shadow-sm border border-slate-200 hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-blue-500">
                <h4 className="font-semibold text-slate-800 text-sm mb-1">{acc.name}</h4>
                <div className="text-xs text-slate-500 flex flex-col gap-1">
                  <span>{acc.ownerAlias}</span>
                  <span>{acc.phone}</span>
                  {acc.website && <span className="text-blue-600 truncate">{acc.website}</span>}
                </div>
                {acc.tags && acc.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                     {acc.tags.slice(0, 3).map(t => (
                        <span key={t} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded border border-slate-200">{t}</span>
                     ))}
                  </div>
                )}
              </div>
            ))}
            {items.length === 0 && (
               <div className="text-center py-8 text-slate-400 text-sm border-2 border-dashed border-slate-300 rounded">
                  No Accounts
               </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const renderSplitView = () => (
    <div className="flex h-full">
      {/* List Sidebar */}
      <div className="w-[350px] border-r border-slate-200 flex flex-col bg-white h-full">
         <div className="p-2 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500">
            {processedAccounts.length} Items
         </div>
         <div className="flex-1 overflow-y-auto">
             {processedAccounts.map(acc => (
                 <div key={acc.id} className="p-3 border-b border-slate-100 hover:bg-blue-50 cursor-pointer">
                     <h4 className="text-sm font-semibold text-blue-600 mb-0.5">{acc.name}</h4>
                     <div className="flex justify-between text-xs text-slate-500">
                        <span>{acc.ownerAlias}</span>
                        <span>{acc.industry}</span>
                     </div>
                 </div>
             ))}
         </div>
      </div>
      {/* Detail Placeholder */}
      <div className="flex-1 bg-slate-50 flex items-center justify-center p-10">
          <div className="text-center max-w-md">
             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm border border-slate-200 mx-auto mb-4">
                <LayoutGrid className="h-10 w-10 text-slate-300" />
             </div>
             <h3 className="text-lg font-medium text-slate-800 mb-2">Select an item to view details</h3>
             <p className="text-slate-500 text-sm">Choose an account from the list on the left to see full details, related contacts, and activity history.</p>
          </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-white font-sans border-t border-slate-200 relative" onClick={() => {
        if(isSettingsOpen) setIsSettingsOpen(false);
        if(isDisplayOpen) setIsDisplayOpen(false);
    }}>
        {/* Toast */}
        {toastMessage && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-bounce">
                <Check className="h-4 w-4 text-green-400" />
                {toastMessage}
            </div>
        )}

        {/* Import Wizard */}
        <AccountImportWizard 
            isOpen={isImportWizardOpen}
            onClose={() => setIsImportWizardOpen(false)}
            onImport={handleImportAccounts}
        />

        {/* Create Account Modal */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in" onClick={e => e.stopPropagation()}>
                    <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-slate-800">New Account</h2>
                        <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <form onSubmit={handleCreateAccount} className="p-6 space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Account Name *</label>
                            <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                                value={newAccount.name} onChange={e => setNewAccount({...newAccount, name: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                            <input type="tel" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newAccount.phone} onChange={e => setNewAccount({...newAccount, phone: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Website</label>
                            <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                value={newAccount.website} onChange={e => setNewAccount({...newAccount, website: e.target.value})} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Industry</label>
                            <select 
                                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                                value={newAccount.industry} onChange={e => setNewAccount({...newAccount, industry: e.target.value})}
                            >
                                <option value="Technology">Technology</option>
                                <option value="Software">Software</option>
                                <option value="Finance">Finance</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Account Owner Alias</label>
                            <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50"
                                value={newAccount.ownerAlias} readOnly />
                        </div>
                        <div className="flex justify-end gap-3 mt-6">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Save</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Assign Label Modal */}
        {isLabelModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-fade-in" onClick={e => e.stopPropagation()}>
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                           <Tag className="h-4 w-4 text-blue-600" /> Assign Labels
                        </h2>
                        <button onClick={() => setIsLabelModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <div className="p-6">
                        <p className="text-sm text-slate-600 mb-4">Select labels to apply to {selectedIds.size} accounts.</p>
                        <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                            {PREDEFINED_TAGS.map(tag => (
                                <label key={tag} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded cursor-pointer border border-transparent hover:border-slate-100">
                                    <input 
                                      type="checkbox" 
                                      checked={selectedTags.has(tag)} 
                                      onChange={() => toggleTagSelection(tag)} 
                                      className="h-4 w-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                                    />
                                    <span className="text-sm font-medium text-slate-700">{tag}</span>
                                    {selectedTags.has(tag) && <Check className="h-3 w-3 text-blue-600 ml-auto" />}
                                </label>
                            ))}
                        </div>
                        <div className="relative">
                            <input 
                              type="text" 
                              placeholder="Create custom label..." 
                              value={customTag} 
                              onChange={(e) => setCustomTag(e.target.value)}
                              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none"
                            />
                            {customTag && (
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-blue-600 font-medium">
                                    + Add "{customTag}"
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end gap-3">
                        <button onClick={() => setIsLabelModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg text-sm font-medium transition-colors">Cancel</button>
                        <button onClick={confirmAssignLabels} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">Apply Labels</button>
                    </div>
                </div>
            </div>
        )}

        {/* Header Tab */}
        <div className="px-4 py-2 border-b border-slate-200 bg-white flex items-center gap-4">
             <span className="text-sm font-medium text-slate-700">Accounts</span>
             <div className="flex items-center gap-1 text-sm font-bold text-slate-800 border-b-2 border-blue-600 pb-2 -mb-2.5 px-1 cursor-pointer">
                 Accounts <ChevronDown className="h-3 w-3" />
             </div>
        </div>

        {/* Toolbar */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 flex flex-col gap-3 z-30 relative">
             {/* Top Row */}
             <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                 <div className="flex items-center gap-3">
                     <div className="bg-[#7f56d9] p-1.5 rounded-md shadow-sm">
                         <Building2 className="h-5 w-5 text-white" />
                     </div>
                     <div className="flex flex-col">
                         <span className="text-xs font-medium text-slate-600">Accounts</span>
                         <div className="flex items-center gap-2 group cursor-pointer relative">
                             <h1 className="text-lg font-bold text-slate-900 group-hover:underline" onClick={() => setCurrentView(currentView === 'Recently Viewed' ? 'All Accounts' : 'Recently Viewed')}>
                                {currentView}
                             </h1>
                             <button className="text-slate-500 hover:text-slate-700"><ChevronDown className="h-4 w-4" /></button>
                             <button className="text-slate-500 hover:text-slate-700"><Pin className="h-3.5 w-3.5 rotate-45" /></button>
                         </div>
                     </div>
                 </div>

                 <div className="flex flex-wrap items-center gap-2">
                     <button onClick={() => setIsModalOpen(true)} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Plus className="h-4 w-4 text-slate-500" /> New
                     </button>
                     <button onClick={() => setIsImportWizardOpen(true)} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Download className="h-4 w-4 text-slate-500" /> Import
                     </button>
                     <button onClick={() => selectedIds.size > 0 ? setIsLabelModalOpen(true) : showToast("Select an account first")} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Tag className="h-4 w-4 text-slate-500" /> Assign Label
                     </button>
                 </div>
             </div>

             {/* Bottom Row */}
             <div className="flex flex-col sm:flex-row justify-between sm:items-end mt-1 gap-3">
                 <div className="text-sm text-slate-500">
                     {processedAccounts.length} items • {selectedIds.size} selected
                 </div>
                 <div className="flex items-center gap-3">
                      <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input type="text" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
                              placeholder="Search this list..." 
                              className="pl-9 pr-4 py-1.5 w-full sm:w-64 border border-slate-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white transition-all shadow-sm" />
                      </div>
                      <div className="flex items-center border border-slate-300 rounded bg-white shadow-sm relative">
                          
                          {/* Settings Button & Dropdown */}
                          <div className="relative border-r border-slate-300">
                              <button 
                                onClick={(e) => { e.stopPropagation(); setIsSettingsOpen(!isSettingsOpen); setIsDisplayOpen(false); }}
                                className={`p-1.5 text-slate-500 hover:bg-slate-50 ${isSettingsOpen ? 'bg-slate-100 text-blue-600' : ''}`}
                              >
                                  <Settings className="h-4 w-4" />
                              </button>
                              {isSettingsOpen && (
                                <div className="absolute top-full left-0 mt-1 w-60 bg-white border border-slate-200 rounded shadow-xl z-50 py-1 text-sm animate-fade-in text-slate-700">
                                    <div className="px-3 py-2 font-semibold text-xs text-slate-500 bg-slate-50 border-b border-slate-100">LIST VIEW CONTROLS</div>
                                    <button onClick={() => { setIsModalOpen(true); setIsSettingsOpen(false); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">New</button>
                                    <button onClick={() => showToast("Clone View coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Clone</button>
                                    <button onClick={() => showToast("Rename View coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Rename</button>
                                    <button onClick={() => showToast("Sharing Settings coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Sharing Settings</button>
                                    <div className="border-t border-slate-100 my-1"></div>
                                    <button onClick={() => showToast("Edit List Filters coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Edit List Filters</button>
                                    <button onClick={() => showToast("Select Fields coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Select Fields to Display</button>
                                    <button onClick={() => showToast("Delete View coming soon")} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Delete</button>
                                    <div className="border-t border-slate-100 my-1"></div>
                                    <button onClick={() => { setIsSettingsOpen(false); showToast("View reset"); }} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600">Reset</button>
                                </div>
                              )}
                          </div>

                          {/* Display Button & Dropdown */}
                          <div className="relative border-r border-slate-300">
                              <button 
                                onClick={(e) => { e.stopPropagation(); setIsDisplayOpen(!isDisplayOpen); setIsSettingsOpen(false); }}
                                className={`p-1.5 text-slate-500 hover:bg-slate-50 ${isDisplayOpen ? 'bg-slate-100 text-blue-600' : ''}`}
                              >
                                  {viewMode === 'table' && <List className="h-4 w-4" />}
                                  {viewMode === 'kanban' && <Kanban className="h-4 w-4" />}
                                  {viewMode === 'split' && <Columns className="h-4 w-4" />}
                              </button>
                              {isDisplayOpen && (
                                <div className="absolute top-full right-[-50px] sm:left-0 mt-1 w-48 bg-white border border-slate-200 rounded shadow-xl z-50 py-1 text-sm animate-fade-in text-slate-700">
                                    <div className="px-3 py-2 font-semibold text-xs text-slate-500 bg-slate-50 border-b border-slate-100">DISPLAY AS</div>
                                    <button onClick={() => setViewMode('table')} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600 flex items-center justify-between">
                                        <span className="flex items-center gap-2"><List className="h-4 w-4 text-slate-400" /> Table</span>
                                        {viewMode === 'table' && <Check className="h-4 w-4 text-blue-600" />}
                                    </button>
                                    <button onClick={() => setViewMode('kanban')} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600 flex items-center justify-between">
                                        <span className="flex items-center gap-2"><Kanban className="h-4 w-4 text-slate-400" /> Kanban</span>
                                        {viewMode === 'kanban' && <Check className="h-4 w-4 text-blue-600" />}
                                    </button>
                                    <button onClick={() => setViewMode('split')} className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600 flex items-center justify-between">
                                        <span className="flex items-center gap-2"><Columns className="h-4 w-4 text-slate-400" /> Split View</span>
                                        {viewMode === 'split' && <Check className="h-4 w-4 text-blue-600" />}
                                    </button>
                                </div>
                              )}
                          </div>

                          <button onClick={handleRefresh} className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300">
                            <RotateCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                          </button>
                          <button onClick={() => showToast("Edit mode not available in preview")} className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300"><Pencil className="h-4 w-4" /></button>
                          <button onClick={() => showToast("Chart view coming soon")} className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300"><PieChart className="h-4 w-4" /></button>
                          <button onClick={() => showToast("Filters coming soon")} className="p-1.5 text-slate-500 hover:bg-slate-50"><Filter className="h-4 w-4" /></button>
                      </div>
                 </div>
             </div>
        </div>

        {/* View Content */}
        <div className="flex-1 overflow-auto bg-white relative">
             {viewMode === 'table' && renderTableView()}
             {viewMode === 'kanban' && renderKanbanView()}
             {viewMode === 'split' && renderSplitView()}
        </div>
    </div>
  );
};
