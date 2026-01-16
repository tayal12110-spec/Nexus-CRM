
import React, { useState, useRef, useEffect } from 'react';
import { 
  X, FileText, Database, UploadCloud, AlertTriangle, 
  Check, ArrowRight, ChevronDown, File, Trash2 
} from 'lucide-react';
import { Account } from '../types';

interface AccountImportWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (accounts: Omit<Account, 'id'>[]) => void;
}

// Simplified type definition to avoid complex type resolution issues
const AVAILABLE_FIELDS: { key: string; label: string; required?: boolean }[] = [
  { key: 'name', label: 'Account Name', required: true },
  { key: 'phone', label: 'Phone' },
  { key: 'website', label: 'Website' },
  { key: 'ownerAlias', label: 'Account Owner Alias' },
  { key: 'industry', label: 'Industry' },
];

export const AccountImportWizard: React.FC<AccountImportWizardProps> = ({ isOpen, onClose, onImport }) => {
  const [step, setStep] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [csvHeaders, setCsvHeaders] = useState<string[]>([]);
  const [csvData, setCsvData] = useState<string[][]>([]); // First few rows for preview
  const [fullCsvData, setFullCsvData] = useState<Record<string, string>[]>([]);
  const [mappings, setMappings] = useState<Record<string, string>>({}); // csvHeader -> accountField
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      // Reset state on close
      setTimeout(() => {
        setStep(1);
        setSelectedOption(null);
        setFile(null);
        setCsvHeaders([]);
        setCsvData([]);
        setFullCsvData([]);
        setMappings({});
      }, 300);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // --- Step 2 Logic: File Handling ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) processFile(selectedFile);
  };

  const processFile = (file: File) => {
    setFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      const lines = text.split('\n').filter(line => line.trim() !== '');
      
      if (lines.length > 0) {
        const headers = lines[0].split(',').map(h => h.trim());
        setCsvHeaders(headers);
        
        // Preview data (next 3 lines)
        const preview = lines.slice(1, 4).map(line => line.split(',').map(c => c.trim()));
        setCsvData(preview);

        // Parse full data
        const fullData = lines.slice(1).map(line => {
            const values = line.split(',');
            const row: Record<string, string> = {};
            headers.forEach((h, i) => {
                row[h] = values[i]?.trim() || '';
            });
            return row;
        });
        setFullCsvData(fullData);

        // Auto-map fields
        const initialMappings: Record<string, string> = {};
        headers.forEach(header => {
            const lowerHeader = header.toLowerCase();
            const match = AVAILABLE_FIELDS.find(f => 
                f.label.toLowerCase() === lowerHeader || 
                f.key.toLowerCase() === lowerHeader
            );
            if (match) {
                initialMappings[header] = match.key;
            } else {
                initialMappings[header] = 'skip';
            }
        });
        setMappings(initialMappings);
      }
    };
    reader.readAsText(file);
  };

  // --- Step 3 Logic: Import ---
  const executeImport = () => {
    setLoading(true);
    
    // Simulate processing delay
    setTimeout(() => {
        const newAccounts: Omit<Account, 'id'>[] = fullCsvData.map((row: Record<string, string>) => {
            const acc: any = { tags: [] };
            
            // Apply mappings
            Object.entries(mappings).forEach(([csvHeader, targetField]: [string, string]) => {
                if (targetField && targetField !== 'skip') {
                    acc[targetField] = row[csvHeader];
                }
            });

            // Defaults if missing
            if (!acc.ownerAlias) acc.ownerAlias = 'TTIT';
            
            return acc as Omit<Account, 'id'>;
        }).filter(acc => acc.name); // Ensure required fields

        onImport(newAccounts);
        setLoading(false);
    }, 1500);
  };

  // --- Render Functions ---

  const renderStep1 = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-5xl mx-auto w-full animate-fade-in">
         <div className="mb-10 text-center relative">
             <div className="w-24 h-24 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-0">
                <div className="absolute -top-1 -right-2 transform rotate-12">
                   {/* Butterfly Icon Mock */}
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="#6b21a8" className="opacity-80"><path d="M12 2C12 2 11 3 11 5C11 7 12 9 12 9C12 9 13 7 13 5C13 3 12 2 12 2Z"/><path d="M11 5C11 5 7 2 4 4C1 6 2 10 5 11C5 11 8 8 11 5Z" opacity="0.6"/><path d="M13 5C13 5 17 2 20 4C23 6 22 10 19 11C19 11 16 8 13 5Z" opacity="0.6"/><path d="M5 11C5 11 3 15 5 18C7 21 11 18 11 12C11 12 6 11 5 11Z" opacity="0.4"/><path d="M19 11C19 11 21 15 19 18C17 21 13 18 13 12C13 12 18 11 19 11Z" opacity="0.4"/></svg>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200 w-32 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col gap-1.5">
                    <div className="h-1.5 bg-slate-200 rounded w-full"></div>
                    <div className="h-1.5 bg-slate-200 rounded w-2/3"></div>
                    <div className="h-1.5 bg-slate-200 rounded w-3/4"></div>
                </div>
             </div>
             <h1 className="text-2xl font-bold text-slate-800 mb-2">Import Accounts</h1>
             <p className="text-slate-500 max-w-md mx-auto">
                 Bring in the details about the companies you work with.
             </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
             <div 
                onClick={() => setSelectedOption('file')}
                className={`border rounded-lg p-6 cursor-pointer transition-all flex flex-col justify-between h-40 relative group bg-white ${selectedOption === 'file' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}
             >
                 <div>
                     <h3 className="font-bold text-slate-800 mb-2">Import from File</h3>
                     <p className="text-sm text-slate-500">Upload accounts using a CSV file.</p>
                 </div>
                 <div className="self-end mt-auto">
                     <div className="w-8 h-8 bg-green-600 rounded flex items-center justify-center text-white font-bold text-[10px] shadow-sm">CSV</div>
                 </div>
             </div>

             <div 
                onClick={() => setSelectedOption('wizard')}
                className={`border rounded-lg p-6 cursor-pointer transition-all flex flex-col justify-between h-40 relative group bg-white ${selectedOption === 'wizard' ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}
             >
                 <div>
                     <h3 className="font-bold text-slate-800 mb-2">Import, Update, or Export</h3>
                     <p className="text-sm text-slate-500">Use the Data Import Wizard tool.</p>
                 </div>
                 <div className="self-end mt-auto">
                     <Database className="h-8 w-8 text-slate-400" />
                 </div>
             </div>
         </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="flex-1 flex flex-col items-center justify-center p-8 max-w-4xl mx-auto w-full animate-fade-in">
        <div className="mb-10 text-center">
            <h1 className="text-2xl font-bold text-slate-800 mb-2">Upload Accounts</h1>
            <p className="text-slate-500">Upload a CSV file to quickly add accounts to Salesforce.</p>
        </div>

        <div className="flex gap-8 w-full h-[400px]">
             {/* Left Illustration */}
             <div className="flex-1 flex items-center justify-center bg-blue-50/50 rounded-lg border-2 border-dashed border-blue-100">
                <div className="text-center relative">
                    <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <div className="bg-white p-4 rounded shadow-lg border border-slate-100 w-24 h-28 flex flex-col gap-2 rotate-[-6deg]">
                            <div className="w-6 h-6 bg-slate-200 rounded-full"></div>
                            <div className="h-2 bg-slate-200 w-full rounded"></div>
                            <div className="h-2 bg-slate-200 w-full rounded"></div>
                            <div className="h-2 bg-slate-200 w-3/4 rounded"></div>
                        </div>
                        {/* Stack effect */}
                        <div className="absolute bg-white p-4 rounded shadow-md border border-slate-100 w-24 h-28 flex flex-col gap-2 rotate-[4deg] -z-10 top-2 left-6"></div>
                    </div>
                </div>
             </div>

             {/* Right Upload Area */}
             <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg hover:bg-slate-50 transition-colors relative">
                 <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept=".csv"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                 />
                 {file ? (
                     <div className="text-center">
                         <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                             <FileText className="h-6 w-6" />
                         </div>
                         <p className="font-medium text-slate-800">{file.name}</p>
                         <p className="text-xs text-slate-500 mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                         <button onClick={(e) => { e.preventDefault(); setFile(null); }} className="text-red-500 text-sm mt-3 hover:underline flex items-center justify-center gap-1">
                             <Trash2 className="h-3 w-3" /> Remove
                         </button>
                     </div>
                 ) : (
                     <div className="text-center p-6">
                         <button className="bg-white border border-slate-300 text-blue-600 font-medium px-4 py-2 rounded shadow-sm mb-3 hover:bg-slate-50">
                             <UploadCloud className="inline h-4 w-4 mr-2" />
                             Upload Files
                         </button>
                         <p className="text-slate-400 text-sm">Or drop files</p>
                     </div>
                 )}
             </div>
        </div>
        
        <div className="mt-8 text-center">
            <a href="#" className="text-blue-600 text-sm hover:underline">Download our sample file</a>
        </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="flex-1 flex flex-col w-full h-full overflow-hidden animate-fade-in bg-slate-50">
        <div className="p-8 pb-4 text-center shrink-0">
             <h1 className="text-2xl font-bold text-slate-800 mb-2">Match Fields to Salesforce</h1>
             <p className="text-slate-500 text-sm">
                 Match each column from your file to a field in Salesforce, or select to skip the column.
             </p>
        </div>

        <div className="flex-1 overflow-auto px-8 pb-8">
            <div className="bg-white rounded-lg shadow-sm border border-slate-200">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
                    <span className="text-sm font-semibold text-slate-700">{csvHeaders.length} fields found</span>
                    <span className="text-sm text-slate-500">
                        {Object.values(mappings).filter(v => v !== 'skip').length} fields matched
                    </span>
                </div>
                
                <table className="w-full text-left text-sm">
                    <thead className="text-xs font-semibold text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="px-4 py-3 w-1/4">Your Field</th>
                            <th className="px-4 py-3 w-16 text-center">Alert</th>
                            <th className="px-4 py-3 w-1/3">Salesforce Field</th>
                            <th className="px-4 py-3 w-1/3">Field Preview</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {csvHeaders.map((header, idx) => {
                            const mapping = mappings[header] || 'skip';
                            const isMapped = mapping !== 'skip';
                            
                            return (
                                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-4 py-3 font-medium text-slate-700">
                                        {header}
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        {!isMapped && <AlertTriangle className="h-4 w-4 text-amber-500 mx-auto" />}
                                        {isMapped && <Check className="h-4 w-4 text-green-500 mx-auto" />}
                                    </td>
                                    <td className="px-4 py-3">
                                        <div className="relative">
                                            <select 
                                                value={mapping}
                                                onChange={(e) => setMappings({...mappings, [header]: e.target.value})}
                                                className={`w-full appearance-none border rounded px-3 py-2 pr-8 text-sm outline-none focus:ring-1 focus:ring-blue-500 ${isMapped ? 'border-slate-300 bg-white text-slate-700' : 'border-amber-300 bg-amber-50 text-slate-700'}`}
                                            >
                                                <option value="skip">Skip Import</option>
                                                {AVAILABLE_FIELDS.map(field => (
                                                    <option key={field.key} value={field.key}>{field.label} {field.required ? '*' : ''}</option>
                                                ))}
                                            </select>
                                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-3 w-3 text-slate-400 pointer-events-none" />
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-slate-500 italic truncate max-w-[200px]">
                                        {csvData[0]?.[idx] || '-'}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-white z-[70] flex flex-col animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b border-slate-100">
            <div className="w-8"></div> {/* Spacer */}
            <div className="flex-1 flex justify-center">
                 {/* Progress Steps */}
                 <div className="flex items-center gap-1">
                     <div className={`h-2.5 w-2.5 rounded-full ${step >= 1 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                     <div className={`w-16 h-0.5 ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                     <div className={`h-2.5 w-2.5 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                     <div className={`w-16 h-0.5 ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                     <div className={`h-2.5 w-2.5 rounded-full ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                 </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-100">
                <X className="h-6 w-6" />
            </button>
        </div>

        {/* Modal Content */}
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}

        {/* Modal Footer */}
        <div className="border-t border-slate-200 p-4 flex justify-between items-center bg-white mt-auto">
            <button 
                onClick={() => step > 1 ? setStep(step - 1) : onClose()}
                className="px-6 py-2 border border-slate-300 rounded-full text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
                {step === 1 ? 'Cancel' : 'Back'}
            </button>

            {step === 1 && (
                <button 
                    disabled={!selectedOption}
                    onClick={() => selectedOption === 'file' ? setStep(2) : alert("Wizard feature coming soon.")}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            )}

            {step === 2 && (
                <button 
                    disabled={!file}
                    onClick={() => setStep(3)}
                    className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            )}

            {step === 3 && (
                <button 
                    onClick={executeImport}
                    disabled={loading}
                    className="px-6 py-2 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors disabled:opacity-70 flex items-center gap-2"
                >
                    {loading ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                            Importing...
                        </>
                    ) : 'Start Import'}
                </button>
            )}
        </div>
    </div>
  );
};
