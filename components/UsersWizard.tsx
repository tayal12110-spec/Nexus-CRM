
import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

interface UsersWizardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UsersWizard: React.FC<UsersWizardProps> = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  
  // Mock Users Data
  const [users, setUsers] = useState([
      { id: 1, name: 'Trial TIT NFC,TIT Bengaluru', email: 'tayal12110@gmail.com', status: 'Active' }
  ]);

  if (!isOpen) return null;

  const handleInvite = () => {
      // Mock invite logic
      if(email) {
          alert(`Invite sent to ${email}`);
          setEmail('');
      }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[80] flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col h-[80vh]">
        
        {/* Header */}
        <div className="h-16 border-b border-slate-200 flex items-center justify-center relative bg-white shrink-0">
          <h2 className="text-2xl font-normal text-slate-800">Invite your team</h2>
          <button onClick={onClose} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
             <X className="h-6 w-6" />
          </button>
        </div>

        {/* Top Section - Invitation Form */}
        <div className="bg-[#f3f8fe] p-8 border-b border-slate-200">
            <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        <span className="text-red-500 mr-0.5">*</span>Email
                    </label>
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none" 
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        <span className="text-red-500 mr-0.5">*</span>Profile
                    </label>
                    <div className="relative">
                        <select className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:ring-1 focus:ring-blue-500 outline-none bg-white appearance-none">
                            <option>Select...</option>
                            <option>Standard User</option>
                            <option>System Administrator</option>
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 pointer-events-none" />
                    </div>
                </div>

                <div className="flex justify-between items-center mt-2">
                    <span className="text-sm text-slate-600">9 of 10 licenses remaining. <a href="#" className="text-blue-600 hover:underline">Need more?</a></span>
                    <button 
                        onClick={handleInvite}
                        className="px-6 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors text-sm shadow-sm"
                    >
                        Send Invitation
                    </button>
                </div>
            </div>
        </div>

        {/* Bottom Section - User List */}
        <div className="flex-1 overflow-y-auto p-6">
            <h3 className="text-center text-slate-500 text-lg mb-6">Users and invitations</h3>
            
            <div className="border border-slate-200 rounded-lg overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold">
                        <tr>
                            <th className="px-4 py-3 font-medium">Name</th>
                            <th className="px-4 py-3 font-medium">Email</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium text-right"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-slate-50">
                                <td className="px-4 py-3 text-slate-800">{user.name}</td>
                                <td className="px-4 py-3 text-slate-600">{user.email}</td>
                                <td className="px-4 py-3 text-slate-600">{user.status}</td>
                                <td className="px-4 py-3 text-right">
                                    <button className="text-blue-600 hover:underline text-sm font-medium">Deactivate</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 flex justify-end items-center bg-white">
            <button onClick={onClose} className="px-8 py-2 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors text-sm shadow-sm">
                Close
            </button>
        </div>
      </div>
    </div>
  );
};
