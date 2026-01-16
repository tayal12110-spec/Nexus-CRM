
import React, { useState, useMemo, useRef } from 'react';
import { useData } from '../context/DataContext';
import { 
  Search, ChevronDown, Pin, Settings, 
  RotateCw, Filter, LayoutGrid, SlidersHorizontal, User,
  ArrowUp, ArrowDown, Plus, X, Check, Download, Mail, Tag, Megaphone, Loader2,
  FileText, RefreshCw, Database
} from 'lucide-react';
import { Contact } from '../types';
import { EmailWizard } from './EmailWizard';

const MOCK_CAMPAIGNS = [
  "Q4 Sales Outreach",
  "New Product Webinar",
  "Holiday Season Promo",
  "Tech Conference Follow-up",
  "Cold Lead Reactivation"
];

const MEMBER_STATUSES = ["Sent", "Responded", "Connected", "Open"];
const PREDEFINED_TAGS = ["VIP", "Hot Lead", "Cold", "Follow Up", "Partner", "Churn Risk", "Customer"];

export const Contacts: React.FC = () => {
  const { contacts, addContact, updateContactTags } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [sortConfig, setSortConfig] = useState<{key: keyof Contact, direction: 'asc' | 'desc'} | null>(null);
  
  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false); // New Contact Modal
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false); // Add to Campaign Modal
  const [isImportModalOpen, setIsImportModalOpen] = useState(false); // Import Wizard Modal
  const [isEmailWizardOpen, setIsEmailWizardOpen] = useState(false); // Email Wizard Modal
  const [isLabelModalOpen, setIsLabelModalOpen] = useState(false); // Assign Label Modal
  
  // Campaign Logic State
  const [selectedCampaign, setSelectedCampaign] = useState('');
  const [memberStatus, setMemberStatus] = useState('Sent');
  const [updateExistingStatus, setUpdateExistingStatus] = useState('keep'); // 'keep' | 'overwrite'
  
  // Import Logic State
  const [importOption, setImportOption] = useState<string | null>(null);

  // Label Logic State
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [customTag, setCustomTag] = useState('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [currentView, setCurrentView] = useState('Recently Viewed');
  
  // File Import Ref
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New Contact Form State
  const [newContact, setNewContact] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    position: '',
  });

  // Handle Toast Notification
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Sorting Logic
  const handleSort = (key: keyof Contact) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Filtering & Sorting
  const processedContacts = useMemo(() => {
    let data = [...contacts];
    
    // Filter
    if (searchTerm) {
        const lowerTerm = searchTerm.toLowerCase();
        data = data.filter(c => 
            c.name.toLowerCase().includes(lowerTerm) ||
            c.company.toLowerCase().includes(lowerTerm) ||
            c.email.toLowerCase().includes(lowerTerm) ||
            c.phone.includes(lowerTerm)
        );
    }

    // Sort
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
  }, [contacts, searchTerm, sortConfig]);

  // Selection Logic
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(new Set(processedContacts.map(c => c.id)));
    } else {
      setSelectedIds(new Set());
    }
  };

  const handleSelectRow = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  // Create Contact Handler
  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContact.name) {
        showToast("Name is required");
        return;
    }
    addContact({
        ...newContact,
        status: 'Lead',
        lastContacted: new Date(),
        tags: []
    });
    setNewContact({ name: '', email: '', phone: '', company: '', position: '' });
    setIsModalOpen(false);
    showToast(`Contact "${newContact.name}" created successfully.`);
  };

  // Import Handler
  const handleImportClick = () => {
    setIsImportModalOpen(true);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      if (!text) {
        showToast("File is empty or could not be read.");
        return;
      }

      // Simple CSV Parsing
      const lines = text.split('\n');
      let successCount = 0;
      
      let startIndex = 0;
      if (lines[0].toLowerCase().includes('name') || lines[0].toLowerCase().includes('email')) {
        startIndex = 1;
      }

      for (let i = startIndex; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        const parts = line.split(',');
        if (parts.length >= 1) {
            const name = parts[0]?.trim();
            const email = parts[1]?.trim() || '-';
            const phone = parts[2]?.trim() || '';
            const company = parts[3]?.trim() || '';
            const position = parts[4]?.trim() || '';

            if (name) {
                addContact({
                    name,
                    email,
                    phone,
                    company,
                    position,
                    status: 'Lead',
                    lastContacted: new Date(),
                    tags: []
                });
                successCount++;
            }
        }
      }

      if (successCount > 0) {
        showToast(`Successfully imported ${successCount} contacts.`);
        setIsImportModalOpen(false);
      } else {
        showToast("No valid contacts found in file.");
      }
    };
    reader.onerror = () => showToast("Error reading file.");
    reader.readAsText(file);
  };

  const triggerImport = () => {
      if (importOption === 'file') {
          if (fileInputRef.current) {
            fileInputRef.current.value = '';
            fileInputRef.current.click();
          }
      } else if (importOption) {
          showToast("Integration coming soon. Please use 'Import from File'.");
      } else {
          showToast("Please select an import method.");
      }
  };

  // Campaign Handler
  const handleCampaignClick = () => {
    if (selectedIds.size === 0) {
      showToast("Please select at least one contact to add to a campaign.");
      return;
    }
    setIsCampaignModalOpen(true);
  };

  const confirmAddToCampaign = () => {
    if (!selectedCampaign) {
      showToast("Please select a campaign.");
      return;
    }
    // In a real app, make API call here.
    showToast(`Added ${selectedIds.size} contacts to "${selectedCampaign}" as "${memberStatus}".`);
    setIsCampaignModalOpen(false);
    setSelectedIds(new Set()); // Clear selection
    setSelectedCampaign('');
  };

  // Label Handler
  const confirmAssignLabels = () => {
    const tagsToAssign = Array.from(selectedTags);
    if (customTag.trim()) {
      tagsToAssign.push(customTag.trim());
    }

    if (tagsToAssign.length === 0) {
      showToast("Please select or enter at least one label.");
      return;
    }

    updateContactTags(Array.from(selectedIds), tagsToAssign);
    showToast(`Assigned ${tagsToAssign.length} labels to ${selectedIds.size} contacts.`);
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

  // Simulated Refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      showToast("List updated.");
    }, 1000);
  };

  // Bulk Actions
  const handleBulkAction = (action: string) => {
    if (selectedIds.size === 0) {
      showToast("Please select at least one contact.");
      return;
    }
    
    if (action === "Send Email") {
        setIsEmailWizardOpen(true);
        return;
    }

    if (action === "Assign Label") {
        setIsLabelModalOpen(true);
        return;
    }

    showToast(`${action} triggered for ${selectedIds.size} contacts.`);
  };

  return (
    <div className="flex flex-col h-full bg-white font-sans border-t border-slate-200 relative">
        {/* Hidden File Input */}
        <input 
            type="file" 
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".csv,.txt" 
            className="hidden"
        />

        {/* Toast */}
        {toastMessage && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-xl z-50 flex items-center gap-2 animate-bounce">
                <Check className="h-4 w-4 text-green-400" />
                {toastMessage}
            </div>
        )}

        {/* Email Wizard */}
        <EmailWizard 
          isOpen={isEmailWizardOpen} 
          onClose={() => setIsEmailWizardOpen(false)} 
          recipientCount={selectedIds.size} 
        />

        {/* Create Contact Modal */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in">
                    <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
                        <h2 className="text-lg font-bold text-slate-800">New Contact</h2>
                        <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    <form onSubmit={handleCreateContact} className="p-6 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
                                <input required type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none" 
                                    value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} placeholder="e.g. John Doe"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                                <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newContact.company} onChange={e => setNewContact({...newContact, company: e.target.value})} placeholder="e.g. Acme Inc"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Position</label>
                                <input type="text" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newContact.position} onChange={e => setNewContact({...newContact, position: e.target.value})} placeholder="e.g. CEO"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input type="email" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newContact.email} onChange={e => setNewContact({...newContact, email: e.target.value})} placeholder="john@example.com"/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                                <input type="tel" className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                                    value={newContact.phone} onChange={e => setNewContact({...newContact, phone: e.target.value})} placeholder="+1 234 567 890"/>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-6">
                            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Save Contact</button>
                        </div>
                    </form>
                </div>
            </div>
        )}

        {/* Assign Label Modal */}
        {isLabelModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
                        <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                           <Tag className="h-4 w-4 text-blue-600" /> Assign Labels
                        </h2>
                        <button onClick={() => setIsLabelModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                    
                    <div className="p-6">
                        <p className="text-sm text-slate-600 mb-4">Select labels to apply to {selectedIds.size} selected contacts.</p>
                        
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

        {/* Add to Campaign Modal */}
        {isCampaignModalOpen && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded shadow-2xl w-full max-w-[600px] overflow-hidden animate-fade-in flex flex-col max-h-[90vh]">
                    <div className="p-4 text-center border-b border-slate-200">
                        <h2 className="text-xl text-slate-800 font-normal">Add to Campaign</h2>
                    </div>
                    
                    <div className="p-8 flex-1 overflow-y-auto">
                        <div className="mb-4">
                            <p className="text-sm text-slate-600 font-medium">
                                {selectedIds.size} Contact{selectedIds.size !== 1 ? 's' : ''} Selected
                            </p>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm text-slate-600 mb-1">
                                <span className="text-red-500 mr-1">*</span>Campaign
                            </label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                   <Search className="h-4 w-4 text-slate-400" />
                                </div>
                                <input 
                                    type="text" 
                                    placeholder="Search Campaigns..." 
                                    className="w-full pl-9 pr-8 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm"
                                    list="campaigns-list"
                                    value={selectedCampaign}
                                    onChange={(e) => setSelectedCampaign(e.target.value)}
                                />
                                <datalist id="campaigns-list">
                                    {MOCK_CAMPAIGNS.map(c => <option key={c} value={c} />)}
                                </datalist>
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                    <Search className="h-4 w-4 text-slate-400 opacity-0" /> {/* Spacer */}
                                </div>
                            </div>
                        </div>

                        <div className="mb-6">
                             <label className="block text-sm text-slate-600 mb-1">
                                Member Status
                            </label>
                            <div className="relative">
                                <select 
                                    className="w-full border border-slate-300 rounded-md px-3 py-2 appearance-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none bg-slate-100 text-sm text-slate-700"
                                    value={memberStatus}
                                    onChange={(e) => setMemberStatus(e.target.value)}
                                >
                                    {MEMBER_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                            </div>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm text-slate-700 font-medium mb-2">
                                Update existing campaign members?
                            </label>
                            <div className="flex flex-col gap-2">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                        type="radio" 
                                        name="updateStatus" 
                                        checked={updateExistingStatus === 'keep'}
                                        onChange={() => setUpdateExistingStatus('keep')}
                                        className="text-blue-600 focus:ring-blue-500 h-4 w-4 border-slate-300"
                                    />
                                    <span className="text-sm text-slate-700">Keep member status</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                        type="radio" 
                                        name="updateStatus" 
                                        checked={updateExistingStatus === 'overwrite'}
                                        onChange={() => setUpdateExistingStatus('overwrite')}
                                        className="text-blue-600 focus:ring-blue-500 h-4 w-4 border-slate-300"
                                    />
                                    <span className="text-sm text-slate-700">Overwrite member status</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className="p-4 border-t border-slate-200 flex justify-end gap-3 bg-white rounded-b">
                        <button onClick={() => setIsCampaignModalOpen(false)} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 transition-colors">
                            Cancel
                        </button>
                        <button onClick={confirmAddToCampaign} className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                            Submit
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* Import Wizard Modal - NEW IMPLEMENTATION */}
        {isImportModalOpen && (
            <div className="fixed inset-0 bg-white z-[60] flex flex-col animate-fade-in">
                 {/* Header */}
                 <div className="flex justify-end p-4">
                     <button onClick={() => setIsImportModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                        <X className="h-6 w-6" />
                     </button>
                 </div>
                 
                 <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full px-6">
                     <div className="mb-12 text-center relative">
                         <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-0">
                            <div className="absolute top-2 right-4 transform rotate-12">
                                <Megaphone className="h-6 w-6 text-purple-600" />
                            </div>
                            <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 w-40 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
                                <div className="space-y-2">
                                    <div className="h-2 bg-slate-200 rounded w-full"></div>
                                    <div className="h-2 bg-slate-200 rounded w-2/3"></div>
                                    <div className="h-2 bg-slate-200 rounded w-3/4"></div>
                                </div>
                            </div>
                         </div>
                         <h1 className="text-3xl font-bold text-slate-900 mb-2">Start with Contacts</h1>
                         <p className="text-slate-500 max-w-lg mx-auto mb-8">
                             Get organized and make the most of your relationships by adding contacts to Salesforce.
                             To capture unique details about your customers, create custom fields <span className="font-bold">before</span> importing your data. <a href="#" className="text-blue-600 hover:underline">Create custom fields.</a>
                         </p>
                     </div>

                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                         {/* Option 1 */}
                         <div 
                            onClick={() => setImportOption('file')}
                            className={`border rounded-lg p-6 cursor-pointer transition-all flex flex-col justify-between h-48 relative overflow-hidden group ${importOption === 'file' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}
                         >
                             <div>
                                 <h3 className="font-bold text-slate-800 mb-2">Import from File</h3>
                                 <p className="text-sm text-slate-500">Upload contacts using a CSV file.</p>
                             </div>
                             <div className="self-end mt-auto">
                                 <div className="w-10 h-10 bg-green-600 rounded flex items-center justify-center text-white font-bold text-xs">CSV</div>
                             </div>
                         </div>

                         {/* Option 2 */}
                         <div 
                            onClick={() => setImportOption('sync')}
                            className={`border rounded-lg p-6 cursor-pointer transition-all flex flex-col justify-between h-48 relative overflow-hidden group ${importOption === 'sync' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}
                         >
                             <div>
                                 <h3 className="font-bold text-slate-800 mb-2">Sync with Google or Microsoft</h3>
                                 <p className="text-sm text-slate-500">Bring your contacts into Salesforce and keep them in sync.</p>
                             </div>
                             <div className="self-end mt-auto">
                                 <RefreshCw className="h-8 w-8 text-slate-400" />
                             </div>
                         </div>

                         {/* Option 3 */}
                         <div 
                            onClick={() => setImportOption('wizard')}
                            className={`border rounded-lg p-6 cursor-pointer transition-all flex flex-col justify-between h-48 relative overflow-hidden group ${importOption === 'wizard' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}
                         >
                             <div>
                                 <h3 className="font-bold text-slate-800 mb-2">Import, Update, or Export</h3>
                                 <p className="text-sm text-slate-500">Use the Data Import Wizard, an advanced import tool that supports multiple objects, including custom objects.</p>
                             </div>
                             <div className="self-end mt-auto">
                                 <Database className="h-8 w-8 text-slate-400" />
                             </div>
                         </div>
                     </div>
                 </div>

                 {/* Footer */}
                 <div className="border-t border-slate-200 p-6 mt-auto bg-white flex items-center justify-center relative">
                     <div className="flex items-center gap-4 w-full max-w-3xl mx-auto absolute left-0 right-0 top-1/2 -translate-y-1/2 px-12">
                         <div className="w-3 h-3 rounded-full border-2 border-blue-600 bg-white z-10"></div>
                         <div className="flex-1 h-0.5 bg-slate-300"></div>
                         <div className="w-2 h-2 rounded-full bg-slate-300 z-10"></div>
                         <div className="flex-1 h-0.5 bg-slate-300"></div>
                         <div className="w-2 h-2 rounded-full bg-slate-300 z-10"></div>
                         <div className="flex-1 h-0.5 bg-slate-300"></div>
                         <div className="w-2 h-2 rounded-full bg-slate-300 z-10"></div>
                     </div>
                     <div className="ml-auto relative z-20">
                         <button 
                            onClick={triggerImport}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-2 rounded-full font-medium transition-colors disabled:opacity-50"
                            disabled={!importOption}
                         >
                             Next
                         </button>
                     </div>
                 </div>
            </div>
        )}

        {/* Sub Header Tab */}
        <div className="px-4 py-2 border-b border-slate-200 bg-white flex items-center gap-4">
             <span className="text-sm font-medium text-slate-700">Contacts</span>
             <div className="flex items-center gap-1 text-sm font-bold text-slate-800 border-b-2 border-blue-600 pb-2 -mb-2.5 px-1 cursor-pointer">
                 Contacts <ChevronDown className="h-3 w-3" />
             </div>
        </div>

        {/* Toolbar Area */}
        <div className="bg-slate-50 border-b border-slate-200 p-3 flex flex-col gap-3">
             {/* Top Row: Title & Actions */}
             <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                 <div className="flex items-center gap-3">
                     <div className="bg-[#7f56d9] p-1.5 rounded-md shadow-sm">
                         <User className="h-5 w-5 text-white" />
                     </div>
                     <div className="flex flex-col">
                         <span className="text-xs font-medium text-slate-600">Contacts</span>
                         <div className="flex items-center gap-2 group cursor-pointer relative">
                             <h1 className="text-lg font-bold text-slate-900 group-hover:underline" onClick={() => setCurrentView(currentView === 'Recently Viewed' ? 'All Contacts' : 'Recently Viewed')}>
                                {currentView}
                             </h1>
                             <button className="text-slate-500 hover:text-slate-700"><ChevronDown className="h-4 w-4" /></button>
                             <button className="text-slate-500 hover:text-slate-700"><Pin className="h-3.5 w-3.5 rotate-45" /></button>
                         </div>
                     </div>
                 </div>

                 <div className="flex flex-wrap items-center gap-2">
                     <button onClick={handleImportClick} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Download className="h-4 w-4 text-slate-500" /> Import
                     </button>
                     <button onClick={() => setIsModalOpen(true)} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Plus className="h-4 w-4 text-slate-500" /> New
                     </button>
                     <button onClick={handleCampaignClick} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Megaphone className="h-4 w-4 text-slate-500" /> Add to Campaign
                     </button>
                     <button onClick={() => handleBulkAction("Send Email")} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Mail className="h-4 w-4 text-slate-500" /> Send Email
                     </button>
                     <button onClick={() => handleBulkAction("Assign Label")} className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors flex items-center gap-1">
                        <Tag className="h-4 w-4 text-slate-500" /> Assign Label
                     </button>
                 </div>
             </div>

             {/* Bottom Row: Stats, Search, Tools */}
             <div className="flex flex-col sm:flex-row justify-between sm:items-end mt-1 gap-3">
                 <div className="text-sm text-slate-500">
                     {processedContacts.length} items • {selectedIds.size} selected
                 </div>
                 <div className="flex items-center gap-3">
                      <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                          <input 
                              type="text"
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              placeholder="Search this list..." 
                              className="pl-9 pr-4 py-1.5 w-full sm:w-64 border border-slate-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white transition-all shadow-sm"
                          />
                      </div>
                      <div className="flex items-center border border-slate-300 rounded bg-white shadow-sm">
                          <button className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300"><Settings className="h-4 w-4" /></button>
                          <button className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300"><LayoutGrid className="h-4 w-4" /></button>
                          <button onClick={handleRefresh} className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300">
                            {isRefreshing ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCw className="h-4 w-4" />}
                          </button>
                          <button className="p-1.5 text-slate-500 hover:bg-slate-50 border-r border-slate-300"><SlidersHorizontal className="h-4 w-4" /></button>
                          <button className="p-1.5 text-slate-500 hover:bg-slate-50"><Filter className="h-4 w-4" /></button>
                      </div>
                 </div>
             </div>
        </div>

        {/* List View */}
        <div className="flex-1 overflow-auto bg-white relative">
             <table className="w-full text-left text-sm border-collapse min-w-[800px]">
                 <thead className="bg-[#fafaf9] text-slate-600 sticky top-0 z-10 border-b border-slate-200 shadow-sm">
                     <tr>
                         <th className="px-4 py-2 w-12 text-center font-medium">
                             <div className="flex items-center justify-center h-full">
                                <input 
                                  type="checkbox" 
                                  className="w-4 h-4 border-slate-300 rounded focus:ring-blue-500 cursor-pointer accent-blue-600"
                                  onChange={handleSelectAll}
                                  checked={processedContacts.length > 0 && selectedIds.size === processedContacts.length}
                                />
                             </div>
                         </th>
                         {[
                           { key: 'name', label: 'Name' },
                           { key: 'company', label: 'Account Name' },
                           { key: 'phone', label: 'Phone' },
                           { key: 'email', label: 'Email' },
                           { key: 'status', label: 'Contact Owner Alias' }, 
                         ].map((col) => (
                           <th key={col.key} onClick={() => handleSort(col.key as keyof Contact)} className="px-3 py-2 font-semibold text-[13px] hover:text-slate-900 cursor-pointer group border-r border-transparent hover:border-slate-200 bg-[#fafaf9] transition-colors select-none">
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
                     {processedContacts.length > 0 ? (
                        processedContacts.map((contact) => (
                            <tr key={contact.id} className={`group transition-colors ${selectedIds.has(contact.id) ? 'bg-blue-50 hover:bg-blue-100' : 'hover:bg-slate-50'}`}>
                                <td className="px-4 py-2 text-center">
                                     <div className="flex items-center justify-center h-full">
                                       <input 
                                         type="checkbox" 
                                         className="w-4 h-4 border-slate-300 rounded focus:ring-blue-500 cursor-pointer accent-blue-600"
                                         checked={selectedIds.has(contact.id)}
                                         onChange={() => handleSelectRow(contact.id)}
                                       />
                                     </div>
                                </td>
                                <td className="px-3 py-2.5">
                                    <a href="#" onClick={(e) => {e.preventDefault(); showToast(`Opening ${contact.name}`);}} className="text-[#0176d3] hover:underline font-medium text-[13px] block">{contact.name}</a>
                                    {contact.tags && contact.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mt-1">
                                            {contact.tags.map(tag => (
                                                <span key={tag} className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </td>
                                <td className="px-3 py-2.5 text-slate-800 hover:text-[#0176d3] hover:underline cursor-pointer text-[13px]">
                                    {contact.company || '-'}
                                </td>
                                <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                                    {contact.phone}
                                </td>
                                <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                                    {contact.email === '-' ? '' : contact.email}
                                </td>
                                <td className="px-3 py-2.5 text-slate-800 text-[13px]">
                                    TTIT
                                </td>
                                <td className="px-2 py-2.5 text-right relative">
                                    <button onClick={() => showToast("Options menu")} className="p-1 border border-transparent rounded text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-white hover:border-slate-300 hover:text-blue-600 hover:shadow-sm transition-all">
                                        <ChevronDown className="h-3 w-3" />
                                    </button>
                                </td>
                            </tr>
                        ))
                     ) : (
                        <tr>
                            <td colSpan={7} className="text-center py-12 text-slate-500">
                                No contacts found matching your search.
                            </td>
                        </tr>
                     )}
                     {/* Visual padding rows */}
                     {Array.from({ length: Math.max(0, 10 - processedContacts.length) }).map((_, i) => (
                         <tr key={`empty-${i}`} className="">
                             <td className="px-4 py-3">&nbsp;</td>
                             <td className="px-3 py-3">&nbsp;</td>
                             <td className="px-3 py-3">&nbsp;</td>
                             <td className="px-3 py-3">&nbsp;</td>
                             <td className="px-3 py-3">&nbsp;</td>
                             <td className="px-3 py-3">&nbsp;</td>
                             <td className="px-2 py-3">&nbsp;</td>
                         </tr>
                     ))}
                 </tbody>
             </table>
        </div>
    </div>
  );
};
