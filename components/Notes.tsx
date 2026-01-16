
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { 
  FileText, Plus, Search, Tag, MoreHorizontal, Trash2, 
  ChevronLeft, LayoutGrid, Star, Notebook, Settings, Save, X,
  Clock, Hash, Archive
} from 'lucide-react';
import { CRMNote } from '../types';

export const Notes: React.FC = () => {
  const { notes, addNote, updateNote, deleteNote } = useData();
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(notes[0]?.id || null);
  const [search, setSearch] = useState('');
  const [activeNotebook, setActiveNotebook] = useState<string>('All Notes');

  const selectedNote = notes.find(n => n.id === selectedNoteId);

  const filteredNotes = useMemo(() => {
    return notes.filter(n => {
      const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                           n.content.toLowerCase().includes(search.toLowerCase());
      const matchesNotebook = activeNotebook === 'All Notes' || n.notebook === activeNotebook;
      return matchesSearch && matchesNotebook;
    }).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }, [notes, search, activeNotebook]);

  const handleCreateNote = () => {
    const id = addNote({
      title: 'New Note',
      content: '',
      updatedAt: new Date(),
      tags: [],
      notebook: activeNotebook === 'All Notes' ? 'General' : activeNotebook
    });
    setSelectedNoteId(id);
  };

  const notebooks = Array.from(new Set(notes.map(n => n.notebook).filter(Boolean))) as string[];

  return (
    <div className="flex h-full bg-white animate-fade-in overflow-hidden">
      {/* Navigation Sidebar (Evernote Left Pane) */}
      <div className="w-64 bg-[#1a1c1d] flex flex-col shrink-0 text-slate-400">
        <div className="p-4 flex items-center justify-between">
           <div className="flex items-center gap-2 text-white font-bold">
              <div className="w-8 h-8 bg-[#00a82d] rounded-lg flex items-center justify-center">
                 <FileText className="h-5 w-5 text-white" />
              </div>
              <span>Notes</span>
           </div>
           <button onClick={handleCreateNote} className="hover:bg-white/10 p-1.5 rounded-full transition-colors">
              <Plus className="h-5 w-5" />
           </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-4">
           <div className="space-y-1">
              <button 
                onClick={() => setActiveNotebook('All Notes')}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeNotebook === 'All Notes' ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}
              >
                <FileText className="h-4 w-4" />
                All Notes
              </button>
              <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/5 transition-colors">
                <Star className="h-4 w-4" />
                Shortcuts
              </button>
           </div>

           <div className="mt-8">
              <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Notebooks</h3>
              <div className="space-y-1">
                {notebooks.map(nb => (
                  <button 
                    key={nb}
                    onClick={() => setActiveNotebook(nb)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${activeNotebook === nb ? 'bg-white/10 text-white' : 'hover:bg-white/5'}`}
                  >
                    <Notebook className="h-4 w-4" />
                    {nb}
                  </button>
                ))}
              </div>
           </div>

           <div className="mt-8">
              <h3 className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Tags</h3>
              <div className="space-y-1">
                {Array.from(new Set(notes.flatMap(n => n.tags))).map(tag => (
                  <button key={tag} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/5 transition-colors">
                    <Hash className="h-4 w-4" />
                    {tag}
                  </button>
                ))}
              </div>
           </div>
        </div>

        <div className="p-4 border-t border-white/10">
           <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium hover:bg-white/5 transition-colors">
             <Archive className="h-4 w-4" />
             Trash
           </button>
        </div>
      </div>

      {/* Note List (Middle Pane) */}
      <div className="w-80 border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-4 border-b border-slate-200 space-y-4 bg-white">
           <h2 className="text-xl font-bold text-slate-800">{activeNotebook}</h2>
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search notes..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#00a82d] transition-all"
              />
           </div>
           <div className="flex justify-between items-center text-xs text-slate-500">
              <span>{filteredNotes.length} notes</span>
              <button className="flex items-center gap-1 hover:text-slate-800 transition-colors">
                 Recent <ChevronLeft className="h-3 w-3 rotate-270" />
              </button>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
           {filteredNotes.map(note => (
             <div 
               key={note.id}
               onClick={() => setSelectedNoteId(note.id)}
               className={`p-4 cursor-pointer transition-all border-l-4 ${selectedNoteId === note.id ? 'bg-slate-50 border-[#00a82d]' : 'border-transparent hover:bg-slate-50'}`}
             >
                <div className="flex justify-between items-start mb-1">
                   <h4 className={`text-sm font-bold truncate ${selectedNoteId === note.id ? 'text-slate-900' : 'text-slate-700'}`}>
                      {note.title || 'Untitled Note'}
                   </h4>
                   <span className="text-[10px] text-slate-400 whitespace-nowrap ml-2">
                      {new Date(note.updatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                   </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                   {note.content || 'No additional text'}
                </p>
                {note.tags.length > 0 && (
                   <div className="flex flex-wrap gap-1 mt-3">
                      {note.tags.map(tag => (
                        <span key={tag} className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200">
                           {tag}
                        </span>
                      ))}
                   </div>
                )}
             </div>
           ))}
        </div>
      </div>

      {/* Editor (Right Pane) */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedNote ? (
          <>
            <div className="h-16 border-b border-slate-100 flex items-center justify-between px-6 shrink-0">
               <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Last edited on {new Date(selectedNote.updatedAt).toLocaleString()}</span>
                  <div className="h-4 w-px bg-slate-200"></div>
                  <button className="hover:text-slate-600 flex items-center gap-1"><Tag className="h-3 w-3" /> Add Tag</button>
               </div>
               <div className="flex items-center gap-3">
                  <button onClick={() => deleteNote(selectedNote.id)} className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                     <Trash2 className="h-5 w-5" />
                  </button>
                  <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                     <MoreHorizontal className="h-5 w-5" />
                  </button>
               </div>
            </div>

            <div className="flex-1 overflow-y-auto p-10 max-w-4xl mx-auto w-full">
               <input 
                 type="text" 
                 value={selectedNote.title}
                 onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
                 placeholder="Title"
                 className="w-full text-4xl font-bold text-slate-800 outline-none mb-8 placeholder:text-slate-200"
               />
               <textarea 
                 value={selectedNote.content}
                 onChange={(e) => updateNote(selectedNote.id, { content: e.target.value })}
                 placeholder="Start writing..."
                 className="w-full h-full text-lg text-slate-600 leading-relaxed outline-none resize-none placeholder:text-slate-200"
               />
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center text-slate-300">
             <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                <FileText className="h-12 w-12" />
             </div>
             <h3 className="text-xl font-bold text-slate-400">Select a note to view</h3>
             <p className="max-w-xs mt-2">Choose from the list on the left or create a new note to get started.</p>
             <button 
               onClick={handleCreateNote}
               className="mt-6 px-6 py-2 bg-[#00a82d] text-white rounded-lg font-bold hover:bg-[#008f26] transition-colors shadow-lg shadow-green-100"
             >
               Create New Note
             </button>
          </div>
        )}
      </div>
    </div>
  );
};
