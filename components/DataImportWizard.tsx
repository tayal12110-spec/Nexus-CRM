
import React, { useState, useRef, useEffect } from 'react';
import { X, HelpCircle, Check, FileText, ChevronDown, UploadCloud, AlertCircle, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';

interface DataImportWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (data: any[]) => void;
  initialObject?: string;
}

export const DataImportWizard: React.FC<DataImportWizardProps> = ({ isOpen, onClose, onImport, initialObject = 'Leads' }) => {
  const [step, setStep] = useState(1);
  const [activeTab, setActiveTab] = useState('Standard objects');
  
  // Selection States
  const [selectedObject, setSelectedObject] = useState('Accounts and Contacts'); // Default per screenshot request context often
  const [importAction, setImportAction] = useState('add_new'); // add_new, update, upsert
  const [dataSource, setDataSource] = useState(''); // csv, outlook, act, gmail
  
  // Configuration States
  const [matchContactBy, setMatchContactBy] = useState('--None--');
  const [matchAccountBy, setMatchAccountBy] = useState('--None--');
  const [updateAccountInfo, setUpdateAccountInfo] = useState(false);
  const [triggerWorkflow, setTriggerWorkflow] = useState(false);
  const [assignCampaign, setAssignCampaign] = useState(false);

  // File State
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mapping State (Mock)
  const [isProcessing, setIsProcessing] = useState(false);

  // Sync initial object if provided
  useEffect(() => {
      if (isOpen && initialObject) {
          setSelectedObject(initialObject === 'Contacts' ? 'Accounts and Contacts' : initialObject);
      }
  }, [isOpen, initialObject]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      if (!dataSource) setDataSource('csv');
    }
  };

  const handleNext = () => {
    if (step === 1) {
        if (!file) {
            alert("Please upload a file to proceed.");
            return;
        }
        setStep(2);
    } else if (step === 2) {
        setStep(3);
    } else {
        // Import Logic
        setIsProcessing(true);
        setTimeout(() => {
            // Mock parsing logic
            const reader = new FileReader();
            reader.onload = (e) => {
                const text = e.target?.result as string;
                // Simple generic parser for demo
                const lines = text.split('\n');
                const headers = lines[0].split(',');
                const data = lines.slice(1).filter(l => l.trim()).map(line => {
                    const values = line.split(',');
                    const obj: any = {};
                    headers.forEach((h, i) => obj[h.trim()] = values[i]?.trim());
                    // Add defaults
                    if (selectedObject === 'Leads' && !obj.status) obj.status = 'New';
                    if (!obj.name && obj.first_name && obj.last_name) obj.name = `${obj.first_name} ${obj.last_name}`;
                    return obj;
                });
                onImport(data);
                setIsProcessing(false);
                onClose();
            };
            reader.readAsText(file!);
        }, 1500);
    }
  };

  // Helper to render configuration fields
  const renderConfigFields = () => (
    <div className="bg-[#f0f8fc] px-4 pb-4 space-y-4 animate-fade-in border-t border-blue-100">
        <div className="pt-2">
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                Match Contact by: <HelpCircle className="h-3 w-3 text-slate-400" />
            </label>
            <div className="relative">
                <select 
                    value={matchContactBy}
                    onChange={(e) => setMatchContactBy(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm bg-white outline-none focus:border-blue-500"
                >
                    <option>--None--</option>
                    <option>Name</option>
                    <option>Email</option>
                    <option>Salesforce ID</option>
                </select>
            </div>
        </div>

        <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                Match Account by: <HelpCircle className="h-3 w-3 text-slate-400" />
            </label>
            <div className="relative">
                <select 
                    value={matchAccountBy}
                    onChange={(e) => setMatchAccountBy(e.target.value)}
                    className="w-full border border-slate-300 rounded px-2 py-1.5 text-sm bg-white outline-none focus:border-blue-500"
                >
                    <option>--None--</option>
                    <option>Name & Site</option>
                    <option>Salesforce ID</option>
                </select>
            </div>
        </div>

        {importAction !== 'add_new' && (
             <div className="space-y-2 pt-1">
                <div className="flex items-start gap-2">
                    <label className="text-xs font-bold text-slate-700 flex items-center gap-1 flex-1">
                        Update existing Account information? <HelpCircle className="h-3 w-3 text-slate-400" />
                    </label>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={updateAccountInfo} onChange={(e) => setUpdateAccountInfo(e.target.checked)} className="rounded border-slate-300 text-blue-600" />
                    <span className="text-xs text-slate-600">Update existing Account information</span>
                </label>
            </div>
        )}

        <div className="space-y-2 pt-1">
            <div className="flex items-start gap-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1 flex-1">
                    Trigger workflow rules and processes? <HelpCircle className="h-3 w-3 text-slate-400" />
                </label>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={triggerWorkflow} onChange={(e) => setTriggerWorkflow(e.target.checked)} className="rounded border-slate-300 text-blue-600" />
                <span className="text-xs text-slate-600">Trigger workflow rules and processes for new and updated records</span>
            </label>
        </div>

        <div className="space-y-2 pt-1">
            <div className="flex items-start gap-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1 flex-1">
                    Assign All Contacts to Campaigns <HelpCircle className="h-3 w-3 text-slate-400" />
                </label>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={assignCampaign} onChange={(e) => setAssignCampaign(e.target.checked)} className="rounded border-slate-300 text-blue-600" />
                <span className="text-xs text-slate-600">Assign contacts to campaigns</span>
            </label>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-white z-[100] flex flex-col animate-fade-in font-sans">
      {/* Header / Stepper */}
      <div className="border-b border-slate-200 px-8 py-4 bg-white flex flex-col gap-4">
        <div className="flex justify-between items-center">
            <div>
               <h1 className="text-2xl font-normal text-slate-800">Import your Data into Salesforce</h1>
               <p className="text-sm text-slate-500 mt-1">You can import up to 50,000 records at a time.</p>
            </div>
            <div className="flex items-center gap-2">
                 <a href="#" className="text-sm text-[#0176d3] hover:underline flex items-center gap-1">
                    Help for this page <HelpCircle className="h-4 w-4" />
                 </a>
                 <button onClick={onClose} className="ml-4 text-slate-400 hover:text-slate-600">
                    <X className="h-6 w-6" />
                 </button>
            </div>
        </div>
        
        {/* Stepper */}
        <div className="flex items-center justify-center w-full max-w-4xl mx-auto mt-2 relative">
             <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -z-10"></div>
             {/* Progress Bar Blue */}
             <div 
               className="absolute top-1/2 left-0 h-0.5 bg-[#0176d3] -z-10 transition-all duration-300" 
               style={{ width: step === 1 ? '15%' : step === 2 ? '50%' : '100%' }}
             ></div>

             <div className="flex justify-between w-full">
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                     <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-[#0176d3]' : 'bg-slate-300'}`}></div>
                     <span className={`text-xs font-bold ${step >= 1 ? 'text-slate-800' : 'text-slate-500'}`}>Choose data</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                     <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-[#0176d3]' : 'bg-slate-300'}`}></div>
                     <span className={`text-xs font-bold ${step >= 2 ? 'text-slate-800' : 'text-slate-500'}`}>Edit mapping</span>
                 </div>
                 <div className="flex flex-col items-center gap-2 bg-white px-2">
                     <div className={`w-3 h-3 rounded-full ${step >= 3 ? 'bg-[#0176d3]' : 'bg-slate-300'}`}></div>
                     <span className={`text-xs font-bold ${step >= 3 ? 'text-slate-800' : 'text-slate-500'}`}>Start import</span>
                 </div>
             </div>
        </div>

        {/* Floating "Getting closer..." badge for fun/mock */}
        {step === 1 && (
            <div className="absolute top-[88px] left-[32%] -translate-x-1/2 bg-[#0176d3] text-white text-[10px] px-2 py-0.5 rounded shadow-sm arrow-bottom hidden sm:block">
                Getting closer...
            </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#f4f6f9] p-6">
        
        {/* Step 1: Choose Data */}
        {step === 1 && (
            <div className="max-w-[1200px] mx-auto grid grid-cols-12 gap-6 h-full">
                
                {/* Column 1: Object Selection */}
                <div className="col-span-12 md:col-span-3 flex flex-col gap-2">
                    <h3 className="text-sm font-medium text-slate-600 flex items-center gap-1">
                        What kind of data are you importing? <HelpCircle className="h-3 w-3 text-slate-400" />
                    </h3>
                    <div className="bg-white border border-slate-300 rounded shadow-sm flex-1 flex flex-col overflow-hidden">
                        <div className="flex border-b border-slate-200">
                            <button 
                                onClick={() => setActiveTab('Standard objects')}
                                className={`flex-1 py-2 text-sm font-medium text-center ${activeTab === 'Standard objects' ? 'bg-white text-slate-800' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                            >
                                Standard objects
                            </button>
                            <button 
                                onClick={() => setActiveTab('Custom objects')}
                                className={`flex-1 py-2 text-sm font-medium text-center ${activeTab === 'Custom objects' ? 'bg-white text-slate-800' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
                            >
                                Custom objects
                            </button>
                        </div>
                        <div className="flex-1 py-2">
                            {['Accounts and Contacts', 'Leads', 'Campaign Members'].map(obj => (
                                <div 
                                    key={obj}
                                    onClick={() => setSelectedObject(obj)}
                                    className={`px-4 py-3 text-sm cursor-pointer flex justify-between items-center ${selectedObject === obj ? 'bg-[#f0f8fc] text-slate-900 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                                >
                                    {obj}
                                    {selectedObject === obj && <Check className="h-4 w-4 text-green-600" />}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Column 2: Action Selection */}
                <div className="col-span-12 md:col-span-4 flex flex-col gap-2">
                    <h3 className="text-sm font-medium text-slate-600 flex items-center gap-1">
                        What do you want to do? <HelpCircle className="h-3 w-3 text-slate-400" />
                    </h3>
                    <div className="bg-white border border-slate-300 rounded shadow-sm flex-1 flex flex-col overflow-hidden">
                        {/* Option 1: Add New */}
                        <div className="border-b border-slate-200">
                            <div 
                                onClick={() => setImportAction('add_new')}
                                className={`px-4 py-3 text-sm cursor-pointer flex justify-between items-center ${importAction === 'add_new' ? 'bg-[#f0f8fc] font-medium' : 'hover:bg-slate-50'}`}
                            >
                                <span>Add new records</span>
                                {importAction === 'add_new' ? <Check className="h-4 w-4 text-green-600" /> : <span className="text-slate-400">&gt;</span>}
                            </div>
                            {/* Logic for Accounts and Contacts - Add New Config */}
                            {importAction === 'add_new' && selectedObject === 'Accounts and Contacts' && renderConfigFields()}
                        </div>

                        {/* Option 2: Update Existing */}
                        <div className="border-b border-slate-200">
                             <div 
                                onClick={() => setImportAction('update')}
                                className={`px-4 py-3 text-sm cursor-pointer flex justify-between items-center ${importAction === 'update' ? 'bg-[#f0f8fc] font-medium' : 'hover:bg-slate-50'}`}
                            >
                                <span>Update existing records</span>
                                {importAction === 'update' ? <Check className="h-4 w-4 text-green-600" /> : <span className="text-slate-400">&gt;</span>}
                            </div>
                            {/* Logic for Update Config */}
                            {importAction === 'update' && selectedObject === 'Accounts and Contacts' && renderConfigFields()}
                        </div>

                        {/* Option 3: Add & Update (Upsert) */}
                        <div>
                             <div 
                                onClick={() => setImportAction('upsert')}
                                className={`px-4 py-3 text-sm cursor-pointer flex justify-between items-center ${importAction === 'upsert' ? 'bg-[#f0f8fc] font-medium' : 'hover:bg-slate-50'}`}
                            >
                                <span>Add new and update existing records</span>
                                {importAction === 'upsert' ? <Check className="h-4 w-4 text-green-600" /> : <span className="text-slate-400">&gt;</span>}
                            </div>
                            
                            {/* Upsert Config Panel */}
                            {importAction === 'upsert' && renderConfigFields()}
                        </div>
                    </div>
                </div>

                {/* Column 3: Source Selection */}
                <div className="col-span-12 md:col-span-5 flex flex-col gap-2">
                    <h3 className="text-sm font-medium text-slate-600 flex items-center gap-1">
                        Where is your data located? <HelpCircle className="h-3 w-3 text-slate-400" />
                    </h3>
                    <div className="bg-white border border-slate-300 rounded shadow-sm flex-1 flex flex-col">
                        
                        {/* Drag Drop Zone */}
                        <div 
                            className="p-6 border-b border-slate-200 border-dashed m-4 rounded bg-slate-50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-100 transition-colors"
                            onDragOver={handleDragOver}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input 
                                type="file" 
                                ref={fileInputRef}
                                className="hidden" 
                                accept=".csv"
                                onChange={handleFileChange}
                            />
                            {file ? (
                                <div className="flex flex-col items-center">
                                    <FileText className="h-8 w-8 text-green-600 mb-2" />
                                    <span className="text-sm font-medium text-slate-800">{file.name}</span>
                                    <span className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</span>
                                    <span className="text-xs text-blue-600 mt-2 hover:underline">Change File</span>
                                </div>
                            ) : (
                                <>
                                    <span className="text-sm font-bold text-slate-600 mb-1">Drag CSV file here to upload</span>
                                    <span className="text-xs text-slate-400">or click to browse</span>
                                </>
                            )}
                        </div>

                        {/* Source List */}
                        <div className="flex-1">
                            {[
                                { id: 'csv', label: 'CSV', icon: FileText },
                                { id: 'outlook', label: 'Outlook CSV', icon: FileText, color: 'text-yellow-600' },
                                { id: 'act', label: 'ACT! CSV', icon: FileText, color: 'text-orange-500' },
                                { id: 'gmail', label: 'GMail CSV', icon: 'G', color: 'text-red-600' }
                            ].map(src => (
                                <div key={src.id} className="border-b border-slate-100 last:border-0">
                                    <div 
                                        onClick={() => setDataSource(src.id)}
                                        className={`px-4 py-3 text-sm cursor-pointer flex items-center gap-3 ${dataSource === src.id ? 'bg-[#f0f8fc] font-medium' : 'hover:bg-slate-50'}`}
                                    >
                                        <div className="w-6 flex justify-center">
                                            {typeof src.icon === 'string' ? (
                                                <span className={`font-bold text-lg ${src.color}`}>{src.icon}</span>
                                            ) : (
                                                <src.icon className={`h-5 w-5 ${src.color || 'text-slate-400'}`} />
                                            )}
                                        </div>
                                        <span className="flex-1 text-slate-700">{src.label}</span>
                                        {dataSource === src.id && <Check className="h-4 w-4 text-green-600" />}
                                    </div>

                                    {/* CSV Config Panel */}
                                    {dataSource === src.id && (
                                        <div className="bg-[#f0f8fc] px-4 pb-4 pl-12 space-y-3 animate-fade-in">
                                            {!file && (
                                                <div>
                                                    <label className="block text-xs font-bold text-slate-700 mb-1">File</label>
                                                    <div className="flex items-center gap-2">
                                                        <button 
                                                            onClick={() => fileInputRef.current?.click()}
                                                            className="px-3 py-1 bg-white border border-slate-300 rounded shadow-sm text-xs font-medium hover:bg-slate-50"
                                                        >
                                                            Choose File
                                                        </button>
                                                        <span className="text-xs text-slate-500">No file chosen</span>
                                                    </div>
                                                </div>
                                            )}
                                            
                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                                                    Character Code <HelpCircle className="h-3 w-3 text-slate-400" />
                                                    {/* Visual cue from screenshot that step is good */}
                                                    <Check className="h-3 w-3 text-green-600 ml-auto" />
                                                </label>
                                                <select className="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white">
                                                    <option>ISO-8859-1 (General US & Western European, ISO-LATIN-1)</option>
                                                    <option>UTF-8</option>
                                                </select>
                                            </div>

                                            <div>
                                                <label className="block text-xs font-bold text-slate-700 mb-1">Values Separated By</label>
                                                <select className="w-full border border-slate-300 rounded px-2 py-1 text-xs bg-white">
                                                    <option>Comma</option>
                                                    <option>Tab</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Step 2: Edit Mapping (Mock) */}
        {step === 2 && (
            <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded shadow-sm p-8">
                 <h2 className="text-lg font-medium text-slate-800 mb-4">Edit Mapping</h2>
                 <p className="text-sm text-slate-600 mb-6">
                    Salesforce attempts to match your CSV headers to system fields. Review and edit the mappings below.
                 </p>

                 <div className="border border-slate-200 rounded-lg overflow-hidden">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500 font-semibold">
                            <tr>
                                <th className="px-4 py-3">CSV Header</th>
                                <th className="px-4 py-3">Mapped Field</th>
                                <th className="px-4 py-3">Sample Data</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {['Name', 'Company', 'Phone', 'Email'].map((field) => (
                                <tr key={field}>
                                    <td className="px-4 py-3 font-medium text-slate-700">{field}</td>
                                    <td className="px-4 py-3 flex items-center gap-2 text-green-600">
                                        <Check className="h-4 w-4" /> {field}
                                    </td>
                                    <td className="px-4 py-3 text-slate-500 italic">Sample Value</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                 </div>
            </div>
        )}

        {/* Step 3: Start Import */}
        {step === 3 && (
            <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded shadow-sm p-8 text-center mt-12">
                 <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                     <Check className="h-8 w-8 text-green-600" />
                 </div>
                 <h2 className="text-xl font-bold text-slate-800 mb-2">Ready to Import!</h2>
                 <p className="text-slate-600 mb-6">
                    You are about to import <span className="font-bold text-slate-900">{file?.name}</span> into <span className="font-bold text-slate-900">{selectedObject}</span> using the action <span className="font-bold text-slate-900">{importAction.replace('_', ' ')}</span>.
                 </p>
                 
                 {isProcessing && (
                    <div className="mb-6 flex items-center justify-center gap-2 text-blue-600 font-medium">
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        Processing...
                    </div>
                 )}
            </div>
        )}

      </div>

      {/* Footer / Actions */}
      <div className="border-t border-slate-200 bg-white p-4 flex justify-end gap-3">
          <button 
             onClick={onClose}
             className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded"
          >
             Cancel
          </button>
          
          {step > 1 && (
              <button 
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 text-sm font-medium border border-slate-300 rounded bg-white text-slate-700 hover:bg-slate-50"
              >
                 Previous
              </button>
          )}

          <button 
            onClick={handleNext}
            disabled={isProcessing}
            className="px-6 py-2 text-sm font-medium bg-[#0176d3] text-white rounded hover:bg-blue-700 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 3 ? (isProcessing ? 'Importing...' : 'Start Import') : 'Next'}
          </button>
      </div>
    </div>
  );
};
