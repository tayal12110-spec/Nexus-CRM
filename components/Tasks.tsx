
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { 
  Circle, CheckCircle2, Plus, 
  Inbox as InboxIcon, Calendar as CalendarIcon, 
  Flag, Paperclip, ChevronUp, ChevronDown,
  X, MoreHorizontal, Filter, Trash2, MapPin, Tag, Bell, AlignLeft, Hash, Target, Mic, Clock,
  Activity, Pencil, ArrowUp, ArrowDown, Copy, Link as LinkIcon, Sun, CalendarDays, Armchair, Ban, CornerUpRight
} from 'lucide-react';
import { CRMTask, SubTask } from '../types';
import { DatePicker } from './DatePicker';
import { DeadlinePicker } from './DeadlinePicker';
import { LabelPicker } from './LabelPicker';
import { ReminderPicker } from './ReminderPicker';
import { LocationPicker } from './LocationPicker';

interface TasksProps {
  view?: 'inbox' | 'today' | 'upcoming';
}

const isSameDay = (d1: Date, d2: Date) => {
  return d1.getFullYear() === d2.getFullYear() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getDate() === d2.getDate();
};

const isBeforeDay = (d1: Date, d2: Date) => {
  const date1 = new Date(d1.getFullYear(), d1.getMonth(), d1.getDate());
  const date2 = new Date(d2.getFullYear(), d2.getMonth(), d2.getDate());
  return date1.getTime() < date2.getTime();
};

const getLabelStyle = (labelName: string) => {
    const lower = labelName.toLowerCase();
    if (lower === 'work') return 'bg-[#fceceb] text-[#202020]'; // Light pinkish
    if (lower === 'personal') return 'bg-[#e5e5e5] text-[#202020]'; // Light grey
    return 'bg-[#e5e5e5] text-[#202020]'; // Default grey
};

export const Tasks: React.FC<TasksProps> = ({ view = 'inbox' }) => {
  const { tasks, toggleTask, updateTask, updateSubTask, deleteTask } = useData();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  
  // Task Picker States
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isDeadlinePickerOpen, setIsDeadlinePickerOpen] = useState(false);
  const [isLabelPickerOpen, setIsLabelPickerOpen] = useState(false);
  const [isReminderPickerOpen, setIsReminderPickerOpen] = useState(false);
  const [isLocationPickerOpen, setIsLocationPickerOpen] = useState(false);

  // Subtask Creation State
  const [isAddingSubtask, setIsAddingSubtask] = useState(false);
  const [subtaskForm, setSubtaskForm] = useState<Partial<SubTask>>({
    title: '',
    description: '',
    priority: 4,
    labels: []
  });

  // Subtask Editing State
  const [editingSubtaskId, setEditingSubtaskId] = useState<string | null>(null);
  const [editSubtaskForm, setEditSubtaskForm] = useState<Partial<SubTask>>({});

  const [activeSubtaskPicker, setActiveSubtaskPicker] = useState<string | null>(null);
  const [isSubtaskListExpanded, setIsSubtaskListExpanded] = useState(true);

  // Refs
  const datePickerRef = useRef<HTMLDivElement>(null);
  const deadlinePickerRef = useRef<HTMLDivElement>(null);
  const labelPickerRef = useRef<HTMLDivElement>(null);
  const reminderPickerRef = useRef<HTMLDivElement>(null);
  const locationPickerRef = useRef<HTMLDivElement>(null);
  const subtaskFormRef = useRef<HTMLDivElement>(null);

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId), [tasks, selectedTaskId]);

  // Close Pickers if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Main Task Pickers
      if (datePickerRef.current && !datePickerRef.current.contains(event.target as Node)) setIsDatePickerOpen(false);
      if (deadlinePickerRef.current && !deadlinePickerRef.current.contains(event.target as Node)) setIsDeadlinePickerOpen(false);
      if (labelPickerRef.current && !labelPickerRef.current.contains(event.target as Node)) setIsLabelPickerOpen(false);
      if (reminderPickerRef.current && !reminderPickerRef.current.contains(event.target as Node)) setIsReminderPickerOpen(false);
      if (locationPickerRef.current && !locationPickerRef.current.contains(event.target as Node)) setIsLocationPickerOpen(false);
      
      // Subtask Form Picker
      if (activeSubtaskPicker && subtaskFormRef.current && !subtaskFormRef.current.contains(event.target as Node)) {
          // Don't close if clicking inside the menu itself (handled by bubbling but extra check helps)
          setActiveSubtaskPicker(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeSubtaskPicker]);

  const groupedTasks = useMemo(() => {
    let filtered = tasks.filter(t => !t.completed || t.id === selectedTaskId);
    const today = new Date();
    
    if (view === 'today') {
      filtered = filtered.filter(t => t.dueDate && isSameDay(new Date(t.dueDate), today));
    }

    const groups = {
      overdue: [] as CRMTask[],
      today: [] as CRMTask[],
      tomorrow: [] as CRMTask[],
      upcoming: [] as CRMTask[],
      noDate: [] as CRMTask[],
    };

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    filtered.forEach(task => {
      if (task.completed && task.id !== selectedTaskId) return;
      if (!task.dueDate) {
        groups.noDate.push(task);
        return;
      }
      const d = new Date(task.dueDate);
      if (isBeforeDay(d, today)) groups.overdue.push(task);
      else if (isSameDay(d, today)) groups.today.push(task);
      else if (isSameDay(d, tomorrow)) groups.tomorrow.push(task);
      else groups.upcoming.push(task);
    });
    return groups;
  }, [tasks, view, selectedTaskId]);

  const handleSaveSubtask = () => {
    if (!selectedTask || !subtaskForm.title) return;
    const newSubTask: SubTask = {
        id: Math.random().toString(36).substr(2, 9),
        title: subtaskForm.title,
        completed: false,
        description: subtaskForm.description,
        priority: subtaskForm.priority,
        dueDate: subtaskForm.dueDate,
        deadline: subtaskForm.deadline,
        labels: subtaskForm.labels,
        reminder: subtaskForm.reminder,
        location: subtaskForm.location
    };
    updateTask(selectedTask.id, { subTasks: [...(selectedTask.subTasks || []), newSubTask] });
    setSubtaskForm({ title: '', description: '', priority: 4, labels: [] });
    setIsAddingSubtask(false);
    setActiveSubtaskPicker(null);
  };

  const handleDeleteSubtask = (subTaskId: string) => {
    if (!selectedTask || !selectedTask.subTasks) return;
    const updated = selectedTask.subTasks.filter(st => st.id !== subTaskId);
    updateTask(selectedTask.id, { subTasks: updated });
  };

  const handleEditClick = (st: SubTask) => {
    setIsAddingSubtask(false);
    setEditingSubtaskId(st.id);
    setEditSubtaskForm({ ...st });
    setActiveSubtaskPicker(null);
  };

  const handleSaveEdit = () => {
    if (!selectedTask || !editingSubtaskId) return;
    updateSubTask(selectedTask.id, editingSubtaskId, editSubtaskForm);
    setEditingSubtaskId(null);
    setEditSubtaskForm({});
    setActiveSubtaskPicker(null);
  };

  const handleCancelEdit = () => {
    setEditingSubtaskId(null);
    setEditSubtaskForm({});
    setActiveSubtaskPicker(null);
  };

  const handleDeleteTask = () => {
      if(selectedTaskId) {
          deleteTask(selectedTaskId);
          setSelectedTaskId(null);
      }
  };

  const removeLabel = (label: string) => {
      if (!selectedTask) return;
      const current = selectedTask.labels || [];
      updateTask(selectedTask.id, { labels: current.filter(l => l !== label) });
  };

  const getPriorityIcon = (p: number) => {
      switch(p) {
          case 1: return <Flag className="h-4 w-4 text-red-600 fill-red-600" />;
          case 2: return <Flag className="h-4 w-4 text-orange-500 fill-orange-500" />;
          case 3: return <Flag className="h-4 w-4 text-blue-500 fill-blue-500" />;
          default: return <Flag className="h-4 w-4 text-slate-400" />;
      }
  };

  const getPriorityLabel = (p: number) => `P${p}`;

  const getSubtasksCount = () => {
      if (!selectedTask || !selectedTask.subTasks) return '0/0';
      const completed = selectedTask.subTasks.filter(s => s.completed).length;
      return `${completed}/${selectedTask.subTasks.length}`;
  };

  const renderSubtaskForm = (
    form: Partial<SubTask>, 
    setForm: (f: Partial<SubTask>) => void, 
    onSave: () => void, 
    onCancel: () => void, 
    isEdit: boolean = false
  ) => (
    <div className="border border-slate-200 rounded-lg p-4 shadow-sm bg-white mb-2 relative" ref={subtaskFormRef}>
        {/* AI Wave Icon */}
        <div className="absolute top-4 right-4 text-slate-400">
            <Activity className="h-5 w-5" />
        </div>

        <div className="mb-3 pr-8">
            <input 
                type="text" 
                placeholder="Task name" 
                className="font-bold text-sm outline-none w-full placeholder:text-slate-400 text-slate-800 bg-transparent mb-1"
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
                autoFocus
                onKeyDown={(e) => { if(e.key === 'Enter') onSave(); }}
            />
            <textarea 
                placeholder="Description"
                className="w-full text-xs text-slate-600 outline-none resize-none placeholder:text-slate-400 bg-transparent"
                rows={1}
                value={form.description || ''}
                onChange={(e) => setForm({...form, description: e.target.value})}
            />
        </div>

        <div className="flex flex-wrap gap-2 mb-4 relative">
            {/* Date Picker Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'date' ? null : 'date')}
                    className={`border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors ${form.dueDate ? 'text-[#de4c4a] border-red-200 bg-red-50' : ''}`}
                >
                    <CalendarIcon className="h-3.5 w-3.5" /> {form.dueDate ? new Date(form.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : 'Date'}
                </button>
                {activeSubtaskPicker === 'date' && (
                    <div className="absolute top-full left-0 mt-1 z-50">
                        <DatePicker 
                            selectedDate={form.dueDate}
                            onSelect={(date) => { setForm({...form, dueDate: date}); setActiveSubtaskPicker(null); }}
                            onClose={() => setActiveSubtaskPicker(null)}
                        />
                    </div>
                )}
            </div>

            {/* Priority Picker Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'priority' ? null : 'priority')}
                    className="border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors"
                >
                    <Flag className={`h-3.5 w-3.5 ${form.priority === 1 ? 'text-red-600' : form.priority === 2 ? 'text-orange-500' : form.priority === 3 ? 'text-blue-500' : 'text-slate-400'}`} /> 
                    Priority
                </button>
                {activeSubtaskPicker === 'priority' && (
                    <div className="absolute top-full left-0 mt-1 z-50 bg-white border border-slate-200 rounded shadow-lg py-1 w-32">
                        {[1, 2, 3, 4].map(p => (
                            <button 
                                key={p} 
                                onClick={() => { setForm({...form, priority: p as any}); setActiveSubtaskPicker(null); }}
                                className="flex items-center gap-2 px-3 py-1.5 hover:bg-slate-50 w-full text-xs text-slate-700"
                            >
                                {getPriorityIcon(p)} Priority {p}
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Reminder Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'reminder' ? null : 'reminder')}
                    className={`border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors ${form.reminder ? 'text-[#de4c4a] border-red-200 bg-red-50' : ''}`}
                >
                    <Clock className="h-3.5 w-3.5" /> Reminders
                </button>
                {activeSubtaskPicker === 'reminder' && (
                    <div className="absolute top-full left-0 mt-1 z-50">
                        <ReminderPicker 
                            onAdd={(r) => { setForm({...form, reminder: r}); setActiveSubtaskPicker(null); }}
                            onClose={() => setActiveSubtaskPicker(null)}
                        />
                    </div>
                )}
            </div>

            {/* Labels Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'label' ? null : 'label')}
                    className="border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors"
                >
                    <Tag className="h-3.5 w-3.5" /> Labels
                </button>
                {activeSubtaskPicker === 'label' && (
                    <div className="absolute top-full left-0 mt-1 z-50">
                        <LabelPicker 
                            selectedLabels={form.labels}
                            onToggle={(label) => {
                                const current = form.labels || [];
                                const next = current.includes(label) ? current.filter(l => l !== label) : [...current, label];
                                setForm({...form, labels: next});
                            }}
                            onClose={() => setActiveSubtaskPicker(null)}
                        />
                    </div>
                )}
            </div>

            {/* Location Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'location' ? null : 'location')}
                    className={`border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors ${form.location ? 'text-[#de4c4a] border-red-200 bg-red-50' : ''}`}
                >
                    <MapPin className="h-3.5 w-3.5" /> Location
                </button>
                {activeSubtaskPicker === 'location' && (
                    <div className="absolute top-full left-0 mt-1 z-50">
                        <LocationPicker 
                            onAdd={(loc) => { setForm({...form, location: loc}); setActiveSubtaskPicker(null); }}
                            onClose={() => setActiveSubtaskPicker(null)}
                        />
                    </div>
                )}
            </div>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4 relative">
            {/* Deadline Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'deadline' ? null : 'deadline')}
                    className={`border border-slate-200 rounded px-2 py-1 text-xs font-medium text-slate-600 flex items-center gap-1.5 hover:bg-slate-50 transition-colors ${form.deadline ? 'text-[#de4c4a] border-red-200 bg-red-50' : ''}`}
                >
                    <Target className="h-3.5 w-3.5" /> Deadline
                </button>
                {activeSubtaskPicker === 'deadline' && (
                    <div className="absolute top-full left-0 mt-1 z-50">
                        <DeadlinePicker 
                            baseDate={form.dueDate}
                            selectedDate={form.deadline}
                            onSelect={(d) => { setForm({...form, deadline: d}); setActiveSubtaskPicker(null); }}
                            onClose={() => setActiveSubtaskPicker(null)}
                        />
                    </div>
                )}
            </div>

            {/* Context Menu Trigger */}
            <div className="relative">
                <button 
                    onClick={() => setActiveSubtaskPicker(activeSubtaskPicker === 'menu' ? null : 'menu')}
                    className="border border-slate-200 rounded px-2 py-1 text-xs text-slate-600 hover:bg-slate-50 font-bold pb-2 h-7 flex items-center justify-center"
                >
                    <MoreHorizontal className="h-4 w-4" />
                </button>
                {activeSubtaskPicker === 'menu' && (
                    <div className="absolute top-full right-[-80px] sm:right-auto sm:left-0 mt-1 w-64 bg-white border border-slate-200 rounded-lg shadow-xl z-50 py-1.5 text-slate-700 text-[13px] font-normal animate-in fade-in zoom-in-95 duration-100 origin-top-left">
                        {/* Task Actions */}
                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <ArrowUp className="h-4 w-4 text-slate-400" /> Add task above
                        </button>
                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <ArrowDown className="h-4 w-4 text-slate-400" /> Add task below
                        </button>
                        
                        <div className="h-px bg-slate-100 my-1.5" />
                        
                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <Pencil className="h-4 w-4 text-slate-400" /> Edit
                            </div>
                            <span className="text-[10px] text-slate-400">Ctrl E</span>
                        </button>

                        <div className="h-px bg-slate-100 my-1.5" />

                        {/* Quick Date Actions */}
                        <div className="px-4 py-1.5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-slate-800">Date</span>
                                <span className="text-slate-400 text-xs">T</span>
                            </div>
                            <div className="flex justify-between gap-1">
                                <button onClick={() => { setForm({...form, dueDate: new Date()}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded text-green-600" title="Today">
                                    <div className="relative">
                                        <CalendarIcon className="h-5 w-5" />
                                        <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold pt-1">{new Date().getDate()}</span>
                                    </div>
                                </button>
                                <button onClick={() => { const d = new Date(); d.setDate(d.getDate() + 1); setForm({...form, dueDate: d}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded text-orange-500" title="Tomorrow">
                                    <Sun className="h-5 w-5" />
                                </button>
                                <button onClick={() => { const d = new Date(); d.setDate(d.getDate() + (6 - d.getDay() + 7) % 7); setForm({...form, dueDate: d}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded text-blue-500" title="Next weekend">
                                    <Armchair className="h-5 w-5" />
                                </button>
                                <button onClick={() => { setForm({...form, dueDate: undefined}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded text-slate-400" title="No Date">
                                    <Ban className="h-5 w-5" />
                                </button>
                                <button onClick={() => setActiveSubtaskPicker('date')} className="p-1.5 hover:bg-slate-100 rounded text-slate-400">
                                    <MoreHorizontal className="h-5 w-5" />
                                </button>
                            </div>
                        </div>

                        {/* Quick Priority Actions */}
                        <div className="px-4 py-1.5">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-semibold text-slate-800">Priority</span>
                                <span className="text-slate-400 text-xs">Y</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setForm({...form, priority: 1}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded border border-slate-200">
                                    <Flag className="h-4 w-4 text-red-600 fill-red-600" />
                                </button>
                                <button onClick={() => { setForm({...form, priority: 2}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded border border-slate-200">
                                    <Flag className="h-4 w-4 text-orange-500 fill-orange-500" />
                                </button>
                                <button onClick={() => { setForm({...form, priority: 3}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded border border-slate-200">
                                    <Flag className="h-4 w-4 text-blue-500 fill-blue-500" />
                                </button>
                                <button onClick={() => { setForm({...form, priority: 4}); setActiveSubtaskPicker(null); }} className="p-1.5 hover:bg-slate-100 rounded border border-slate-200">
                                    <Flag className="h-4 w-4 text-slate-400" />
                                </button>
                            </div>
                        </div>

                        <div className="h-px bg-slate-100 my-1.5" />

                        <button onClick={() => setActiveSubtaskPicker('deadline')} className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <Target className="h-4 w-4 text-slate-400" /> Deadline
                        </button>
                        <button onClick={() => setActiveSubtaskPicker('reminder')} className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <Clock className="h-4 w-4 text-slate-400" /> Reminders
                        </button>

                        <div className="h-px bg-slate-100 my-1.5" />

                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <CornerUpRight className="h-4 w-4 text-slate-400" /> Move to...
                            <span className="ml-auto text-[10px] text-slate-400">V</span>
                        </button>
                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <Copy className="h-4 w-4 text-slate-400" /> Duplicate
                        </button>
                        <button className="w-full text-left px-4 py-1.5 hover:bg-slate-50 flex items-center gap-3">
                            <LinkIcon className="h-4 w-4 text-slate-400" /> Copy link to task
                            <span className="ml-auto text-[10px] text-slate-400">Ctrl C</span>
                        </button>

                        <div className="h-px bg-slate-100 my-1.5" />
                        
                        <div className="flex justify-center py-2">
                            <div className="w-4 h-4 border-2 border-slate-200 border-t-red-500 rounded-full animate-spin opacity-0"></div> 
                        </div>

                        <button 
                            onClick={() => isEdit ? (editingSubtaskId && handleDeleteSubtask(editingSubtaskId)) : onCancel()} 
                            className="w-full text-left px-4 py-1.5 text-[#de4c4a] hover:bg-red-50 flex items-center gap-3"
                        >
                            <Trash2 className="h-4 w-4" /> Delete
                            <span className="ml-auto text-[10px] text-red-300">Del</span>
                        </button>
                    </div>
                )}
            </div>
        </div>

        <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-semibold cursor-pointer hover:bg-slate-50 px-2 py-1 rounded transition-colors">
                <InboxIcon className="h-3.5 w-3.5 text-slate-400" /> Inbox <ChevronDown className="h-3 w-3 text-slate-400" />
            </div>
            <div className="flex gap-2">
                <button 
                    onClick={onCancel}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded text-xs font-bold text-slate-700 transition-colors"
                >
                    Cancel
                </button>
                <button 
                    onClick={onSave}
                    className={`px-3 py-1.5 rounded text-xs font-bold text-white transition-colors ${form.title ? 'bg-[#d1453b] hover:bg-[#b9382e]' : 'bg-[#d1453b]/50 cursor-not-allowed'}`} 
                    disabled={!form.title}
                >
                    {isEdit ? 'Save' : 'Add task'}
                </button>
            </div>
        </div>
    </div>
  );

  return (
    <div className="flex h-full bg-white overflow-hidden relative">
      {/* Main List Area */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${selectedTaskId ? 'mr-[850px]' : ''}`}>
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white z-10">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 capitalize">{view}</h1>
            <p className="text-sm text-slate-500 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg"><Filter className="h-4 w-4" /></button>
            <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg"><MoreHorizontal className="h-4 w-4" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-4 space-y-8">
          {(Object.entries(groupedTasks) as [string, CRMTask[]][]).map(([key, groupTasks]) => (
            groupTasks.length > 0 && (
              <div key={key}>
                <h3 className={`text-xs font-bold uppercase tracking-wider mb-2 ${key === 'overdue' ? 'text-red-500' : 'text-slate-500'}`}>{key}</h3>
                <div className="space-y-1">
                  {groupTasks.map(task => (
                    <div 
                      key={task.id}
                      onClick={() => setSelectedTaskId(task.id)}
                      className={`group flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-colors ${selectedTaskId === task.id ? 'bg-blue-50' : 'hover:bg-slate-50'}`}
                    >
                      <button 
                        onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                        className="mt-0.5 text-slate-400 hover:text-slate-600"
                      >
                        {task.completed ? <CheckCircle2 className="h-5 w-5 text-[#de4c4a]" /> : <Circle className="h-5 w-5" />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm text-slate-800 truncate ${task.completed ? 'line-through text-slate-400' : ''}`}>{task.title}</p>
                        <div className="flex items-center gap-3 mt-1">
                          {task.dueDate && (
                            <span className={`text-[11px] flex items-center gap-1 ${isBeforeDay(new Date(task.dueDate), new Date()) ? 'text-red-500' : 'text-slate-400'}`}>
                              <CalendarIcon className="h-3 w-3" /> {new Date(task.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                            </span>
                          )}
                          {task.projectName && <span className="text-[11px] text-slate-400">#{task.projectName}</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>
      </div>

      {/* Task Detail Panel */}
      {selectedTaskId && selectedTask && (
        <div className="fixed top-0 right-0 w-[850px] h-full bg-white shadow-2xl z-50 flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="h-14 px-6 flex items-center justify-between border-b border-slate-100 shrink-0 bg-white">
            <div className="flex items-center gap-2 text-sm text-slate-600 hover:bg-slate-50 px-2 py-1 rounded cursor-pointer transition-colors">
              <InboxIcon className="h-4 w-4" />
              <span className="font-medium">{selectedTask.projectName || 'Inbox'}</span>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"><ChevronUp className="h-5 w-5" /></button>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"><ChevronDown className="h-5 w-5" /></button>
              <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"><MoreHorizontal className="h-5 w-5" /></button>
              <button onClick={() => setSelectedTaskId(null)} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"><X className="h-5 w-5" /></button>
            </div>
          </div>

          <div className="flex-1 flex overflow-hidden">
              {/* Left Column: Content */}
              <div className="flex-1 overflow-y-auto px-8 py-6 custom-scrollbar">
                  {/* Title */}
                  <div className="flex items-start gap-3 mb-4">
                      <button 
                        onClick={() => toggleTask(selectedTask.id)}
                        className="mt-1.5 transition-transform active:scale-90 shrink-0 group"
                      >
                        {selectedTask.completed 
                          ? <CheckCircle2 className="h-6 w-6 text-[#de4c4a]" strokeWidth={2} /> 
                          : <Circle className="h-6 w-6 text-slate-300 group-hover:text-slate-500" strokeWidth={2} />
                        }
                      </button>
                      <textarea 
                        value={selectedTask.title}
                        onChange={(e) => updateTask(selectedTask.id, { title: e.target.value })}
                        className={`w-full bg-transparent text-xl font-bold leading-normal outline-none resize-none overflow-hidden placeholder:text-slate-300 text-slate-800 ${selectedTask.completed ? 'line-through text-slate-400' : ''}`}
                        rows={1}
                        onInput={(e) => {
                            const target = e.target as HTMLTextAreaElement;
                            target.style.height = 'auto';
                            target.style.height = `${target.scrollHeight}px`;
                        }}
                        placeholder="Task name"
                      />
                  </div>

                  {/* Description */}
                  <div className="flex gap-3 mb-6 pl-1">
                      <div className="w-6 flex justify-center mt-0.5"><AlignLeft className="h-5 w-5 text-slate-300" /></div>
                      <textarea
                          value={selectedTask.description || ''}
                          onChange={(e) => updateTask(selectedTask.id, { description: e.target.value })}
                          placeholder="Description"
                          className="w-full bg-transparent text-sm text-slate-600 placeholder:text-slate-400 outline-none resize-none min-h-[40px]"
                          rows={1}
                          onInput={(e) => {
                              const target = e.target as HTMLTextAreaElement;
                              target.style.height = 'auto';
                              target.style.height = `${target.scrollHeight}px`;
                          }}
                      />
                  </div>

                  {/* Subtasks Section */}
                  <div className="mb-8 pl-1">
                      <div 
                        className="flex items-center gap-2 mb-2 cursor-pointer group" 
                        onClick={() => setIsSubtaskListExpanded(!isSubtaskListExpanded)}
                      >
                          <ChevronDown className={`h-4 w-4 text-slate-400 transition-transform ${isSubtaskListExpanded ? '' : '-rotate-90'}`} />
                          <h3 className="text-sm font-semibold text-slate-700 select-none">Sub-tasks {getSubtasksCount()}</h3>
                      </div>

                      {isSubtaskListExpanded && (
                        <div className="space-y-1 ml-6 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-[-19px] top-2 bottom-4 w-px bg-slate-200"></div>

                            {/* Existing Subtasks */}
                            {selectedTask.subTasks?.map(st => {
                                if (st.id === editingSubtaskId) {
                                    return renderSubtaskForm(editSubtaskForm, setEditSubtaskForm, handleSaveEdit, handleCancelEdit, true);
                                }
                                return (
                                    <div key={st.id} className="group relative">
                                        <div className="flex items-start gap-3 py-1 hover:bg-slate-50 rounded -ml-2 pl-2 pr-2">
                                            <button 
                                                onClick={() => updateSubTask(selectedTask.id, st.id, { completed: !st.completed })}
                                                className={`mt-0.5 ${st.completed ? 'text-slate-400' : 'text-slate-300 hover:text-[#de4c4a]'}`}
                                            >
                                                {st.completed ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                                            </button>
                                            <div className="flex-1 min-w-0">
                                                <div className={`w-full bg-transparent text-sm p-0 ${st.completed ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                                                    {st.title}
                                                </div>
                                                {/* Subtask Metadata Row */}
                                                <div className="flex items-center gap-3 mt-0.5 min-h-[16px]">
                                                    {st.dueDate && (
                                                        <div className={`flex items-center gap-1 text-xs ${st.dueDate < new Date() ? 'text-[#de4c4a]' : 'text-yellow-600'}`}>
                                                            <CalendarIcon className="h-3 w-3" />
                                                            <span>{new Date(st.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                                                        </div>
                                                    )}
                                                    {st.labels && st.labels.length > 0 && (
                                                        <div className="flex items-center gap-2">
                                                            {st.labels.map(l => (
                                                                <div key={l} className="flex items-center gap-1 text-xs text-slate-500">
                                                                    <Tag className="h-3 w-3" /> {l}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button onClick={() => handleEditClick(st)} className="text-slate-300 hover:text-blue-500 p-1">
                                                    <Pencil className="h-3.5 w-3.5" />
                                                </button>
                                                <button onClick={() => handleDeleteSubtask(st.id)} className="text-slate-300 hover:text-[#de4c4a] p-1">
                                                    <X className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                            
                            {/* Add Subtask Button / Form */}
                            {!isAddingSubtask ? (
                                <button 
                                    onClick={() => { setIsAddingSubtask(true); setEditingSubtaskId(null); setActiveSubtaskPicker(null); }}
                                    className="flex items-center gap-2 text-sm text-slate-500 hover:text-[#de4c4a] transition-colors mt-2 py-1 -ml-1"
                                >
                                    <div className="w-4 h-4 rounded-full border border-slate-300 flex items-center justify-center text-slate-400 hover:border-[#de4c4a] hover:text-[#de4c4a]">
                                        <Plus className="h-3 w-3" /> 
                                    </div>
                                    <span className="hover:underline">Add sub-task</span>
                                </button>
                            ) : (
                                renderSubtaskForm(subtaskForm, setSubtaskForm, handleSaveSubtask, () => { setIsAddingSubtask(false); setSubtaskForm({ title: '', description: '', priority: 4, labels: [] }); setActiveSubtaskPicker(null); })
                            )}
                        </div>
                      )}
                  </div>

                  {/* Comments */}
                  <div className="border-t border-slate-100 pt-6 flex gap-4">
                      <div className="w-8 h-8 bg-[#f27429] rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0">V</div>
                      <div className="flex-1 relative">
                          <input 
                            type="text" 
                            placeholder="Comment" 
                            className="w-full border border-slate-200 rounded-full py-2 px-4 text-sm outline-none focus:border-slate-300 focus:ring-2 focus:ring-slate-50 transition-all pr-10"
                          />
                          <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                              <Paperclip className="h-4 w-4" />
                          </button>
                      </div>
                  </div>
              </div>

              {/* Right Column: Details */}
              <div className="w-[300px] bg-[#fafafa] border-l border-slate-100 overflow-y-auto p-6 space-y-6">
                  
                  {/* Project */}
                  <div>
                      <h4 className="text-xs font-semibold text-slate-500 mb-2">Project</h4>
                      <div className="flex items-center gap-2 text-sm text-slate-700 hover:bg-slate-100 p-2 -ml-2 rounded cursor-pointer group">
                          <InboxIcon className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />
                          <span>{selectedTask.projectName || 'Inbox'}</span>
                      </div>
                  </div>

                  {/* Date */}
                  <div className="relative" ref={datePickerRef}>
                      <h4 className="text-xs font-semibold text-slate-500 mb-2">Date</h4>
                      <div 
                        onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
                        className={`flex items-center gap-2 text-sm text-slate-700 hover:bg-slate-100 p-2 -ml-2 rounded cursor-pointer relative group ${isDatePickerOpen ? 'bg-slate-100' : ''}`}
                      >
                          <CalendarIcon className="h-4 w-4 text-[#de4c4a]" />
                          <span className="flex-1">
                              {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No date'}
                          </span>
                      </div>
                      
                      {isDatePickerOpen && (
                        <div className="absolute top-full left-[-8px] mt-1 z-[60]">
                            <DatePicker 
                                selectedDate={selectedTask.dueDate ? new Date(selectedTask.dueDate) : undefined}
                                onSelect={(date) => {
                                    updateTask(selectedTask.id, { dueDate: date });
                                    setIsDatePickerOpen(false);
                                }}
                                onClose={() => setIsDatePickerOpen(false)}
                            />
                        </div>
                      )}
                  </div>

                  {/* Deadline */}
                  <div className="relative" ref={deadlinePickerRef}>
                      <h4 className="text-xs font-semibold text-slate-500 mb-2">Deadline</h4>
                      <div 
                        onClick={() => setIsDeadlinePickerOpen(!isDeadlinePickerOpen)}
                        className={`flex items-center gap-2 text-sm text-slate-700 hover:bg-slate-100 p-2 -ml-2 rounded cursor-pointer group ${isDeadlinePickerOpen ? 'bg-slate-100' : ''}`}
                      >
                          <Target className="h-4 w-4 text-[#de4c4a]" />
                          <span>
                              {selectedTask.deadline ? new Date(selectedTask.deadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No deadline'}
                          </span>
                      </div>

                      {isDeadlinePickerOpen && (
                        <div className="absolute top-full left-[-8px] mt-1 z-[60]">
                            <DeadlinePicker 
                                baseDate={selectedTask.dueDate ? new Date(selectedTask.dueDate) : undefined}
                                selectedDate={selectedTask.deadline ? new Date(selectedTask.deadline) : undefined}
                                onSelect={(date) => {
                                    updateTask(selectedTask.id, { deadline: date });
                                    setIsDeadlinePickerOpen(false);
                                }}
                                onClose={() => setIsDeadlinePickerOpen(false)}
                            />
                        </div>
                      )}
                  </div>

                  {/* Priority */}
                  <div>
                      <h4 className="text-xs font-semibold text-slate-500 mb-2">Priority</h4>
                      <div className="relative group hover:bg-slate-100 p-2 -ml-2 rounded">
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                              {getPriorityIcon(selectedTask.priority || 4)}
                              <span>{getPriorityLabel(selectedTask.priority || 4)}</span>
                          </div>
                          <select 
                            value={selectedTask.priority || 4}
                            onChange={(e) => updateTask(selectedTask.id, { priority: parseInt(e.target.value) as 1|2|3|4 })}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          >
                              <option value={1}>P1</option>
                              <option value={2}>P2</option>
                              <option value={3}>P3</option>
                              <option value={4}>P4</option>
                          </select>
                      </div>
                  </div>

                  {/* Labels */}
                  <div className="relative" ref={labelPickerRef}>
                      <div className="flex justify-between items-center mb-2">
                          <h4 className="text-xs font-semibold text-slate-500">Labels</h4>
                          <button onClick={() => setIsLabelPickerOpen(!isLabelPickerOpen)} className="text-slate-400 hover:text-slate-600"><Plus className="h-4 w-4" /></button>
                      </div>
                      <div className="flex flex-wrap gap-2">
                          {selectedTask.labels?.map(label => (
                              <span 
                                key={label} 
                                className={`text-xs px-2 py-1 rounded flex items-center gap-1 ${getLabelStyle(label)}`}
                              >
                                  {label}
                                  <button onClick={() => removeLabel(label)} className="hover:text-slate-900 text-slate-500"><X className="h-3 w-3" /></button>
                              </span>
                          ))}
                      </div>
                      
                      {isLabelPickerOpen && (
                        <div className="absolute top-full left-0 mt-1 z-[60]">
                            <LabelPicker 
                                selectedLabels={selectedTask.labels}
                                onToggle={(label) => {
                                    const current = selectedTask.labels || [];
                                    const next = current.includes(label) ? current.filter(l => l !== label) : [...current, label];
                                    updateTask(selectedTask.id, { labels: next });
                                }}
                                onClose={() => setIsLabelPickerOpen(false)}
                            />
                        </div>
                      )}
                  </div>

                  {/* Reminders */}
                  <div className="relative" ref={reminderPickerRef}>
                      <div 
                        onClick={() => setIsReminderPickerOpen(!isReminderPickerOpen)}
                        className={`flex justify-between items-center py-2 border-t border-slate-200 cursor-pointer hover:bg-slate-100 -mx-2 px-2 rounded ${isReminderPickerOpen ? 'bg-slate-100' : ''}`}
                      >
                          <div className="flex items-center gap-2">
                              <span className="text-sm text-slate-600 font-medium">Reminders</span>
                              {selectedTask.reminder && <span className="text-xs text-[#de4c4a] bg-red-50 px-1.5 py-0.5 rounded">{selectedTask.reminder}</span>}
                          </div>
                          <Plus className="h-4 w-4 text-slate-400" />
                      </div>
                      {isReminderPickerOpen && (
                        <div className="absolute top-full right-[-8px] mt-1 z-[60]">
                            <ReminderPicker 
                                onAdd={(reminder) => {
                                    updateTask(selectedTask.id, { reminder });
                                }}
                                onClose={() => setIsReminderPickerOpen(false)}
                            />
                        </div>
                      )}
                  </div>

                  {/* Location */}
                  <div className="relative" ref={locationPickerRef}>
                      <div 
                        onClick={() => setIsLocationPickerOpen(!isLocationPickerOpen)}
                        className={`flex justify-between items-center py-2 border-t border-slate-200 cursor-pointer hover:bg-slate-100 -mx-2 px-2 rounded ${isLocationPickerOpen ? 'bg-slate-100' : ''}`}
                      >
                          <div className="flex items-center gap-2">
                              <span className="text-sm text-slate-600 font-medium">Location</span>
                              {selectedTask.location && <MapPin className="h-3 w-3 text-[#de4c4a]" />}
                          </div>
                          <Plus className="h-4 w-4 text-slate-400" />
                      </div>
                      {isLocationPickerOpen && (
                        <div className="absolute top-full right-[-8px] mt-1 z-[60]">
                            <LocationPicker 
                                onAdd={(location) => {
                                    updateTask(selectedTask.id, { location });
                                }}
                                onClose={() => setIsLocationPickerOpen(false)}
                            />
                        </div>
                      )}
                  </div>

                  <div className="pt-8 flex justify-center">
                      <button 
                        onClick={handleDeleteTask}
                        className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                      >
                          <Trash2 className="h-3 w-3" /> Delete task
                      </button>
                  </div>

              </div>
          </div>
        </div>
      )}
    </div>
  );
};
