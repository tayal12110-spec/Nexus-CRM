
import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { 
  ChevronDown, Inbox as InboxIcon, Hash, CheckCircle2, 
  ChevronRight, MoreVertical, X, Calendar as CalendarIcon, 
  Flag, ChevronUp, Plus, Paperclip, Circle
} from 'lucide-react';
import { CRMTask } from '../types';

export const CompletedTasks: React.FC = () => {
  const { tasks, toggleTask, updateSubTask } = useData();
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isSubtasksExpanded, setIsSubtasksExpanded] = useState(true);

  // Filter and Sort Completed Tasks
  const completedTasks = useMemo(() => {
    return tasks
      .filter(t => t.completed)
      .sort((a, b) => {
        const dateA = a.completedAt || a.dueDate || new Date(0);
        const dateB = b.completedAt || b.dueDate || new Date(0);
        return dateB.getTime() - dateA.getTime();
      });
  }, [tasks]);

  const selectedTask = useMemo(() => tasks.find(t => t.id === selectedTaskId), [tasks, selectedTaskId]);

  // Group by Date
  const groupedTasks = useMemo(() => {
    const groups: Record<string, CRMTask[]> = {};
    
    completedTasks.forEach(task => {
      const date = task.completedAt || task.dueDate || new Date();
      const dateKey = date.toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      }) + ' · ' + date.toLocaleDateString('en-GB', { weekday: 'long' });
      
      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }
      groups[dateKey].push(task);
    });

    return groups;
  }, [completedTasks]);

  const getSubtaskStats = (task: CRMTask) => {
    if (!task.subTasks || task.subTasks.length === 0) return null;
    const completedCount = task.subTasks.filter(st => st.completed).length;
    return `${completedCount}/${task.subTasks.length}`;
  };

  return (
    <div className="flex h-full bg-white overflow-hidden relative">
      {/* List Container */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${selectedTaskId ? 'mr-[400px]' : ''}`}>
        <div className="px-8 py-8 pb-4 flex items-center gap-2">
          <h1 className="text-2xl font-bold text-slate-800">Activity: All projects</h1>
          <ChevronDown className="h-5 w-5 text-slate-400 mt-1" />
        </div>

        <div className="flex-1 overflow-y-auto px-8 space-y-8 pb-20">
          {Object.entries(groupedTasks).map(([dateKey, groupTasks]: [string, CRMTask[]]) => (
            <div key={dateKey}>
              <h3 className="text-sm font-bold text-slate-800 border-b border-slate-100 pb-2 mb-4">
                {dateKey}
              </h3>
              
              <div className="space-y-6">
                {groupTasks.map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => setSelectedTaskId(task.id)}
                    className={`flex items-start gap-4 group cursor-pointer p-2 -ml-2 rounded-lg transition-colors ${selectedTaskId === task.id ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                  >
                    {/* Avatar / Icon */}
                    <div className="mt-0.5 relative shrink-0">
                       <div className="w-8 h-8 rounded-full bg-[#f27429] flex items-center justify-center text-white font-bold text-sm">
                          {task.title.charAt(0)}
                       </div>
                       <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 shadow-sm">
                          <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                       </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex justify-between items-start pt-1.5 border-b border-slate-50 pb-4 group-last:border-0">
                       <div className="flex flex-col gap-1">
                          <div className="text-sm text-slate-800">
                             <span className="font-normal text-slate-700">You completed a task: </span>
                             <span className="font-medium underline decoration-slate-300 decoration-1 underline-offset-2 hover:text-[#de4c4a]">
                                {task.title}
                             </span>
                          </div>
                          <span className="text-xs text-slate-400">
                             {task.completedAt 
                                ? task.completedAt.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })
                                : '00:00'
                             }
                          </span>
                       </div>

                       {/* Project Label */}
                       <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0 ml-4">
                          <span>{task.projectName || 'Inbox'}</span>
                          {task.projectName ? (
                             <Hash className="h-3 w-3 text-slate-400" />
                          ) : (
                             <InboxIcon className="h-3 w-3 text-slate-400" />
                          )}
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {Object.keys(groupedTasks).length === 0 && (
             <div className="text-center py-20 text-slate-400">
                <p>No completed tasks found.</p>
             </div>
          )}
        </div>
      </div>

      {/* Task Detail Panel (Matches User Screenshot Aesthetics) */}
      {selectedTaskId && selectedTask && (
        <div className="fixed top-0 right-0 w-[400px] h-full bg-[#1a1c1d] border-l border-white/5 shadow-2xl z-50 flex flex-col text-slate-200 animate-in slide-in-from-right duration-300">
          
          {/* Header Bar */}
          <div className="h-14 px-4 flex items-center justify-between border-b border-white/5 shrink-0">
            <div className="flex items-center gap-1 text-[13px] text-slate-400 hover:text-white cursor-pointer transition-colors group">
              <InboxIcon className="h-4 w-4 text-[#db4c3f]" />
              <span className="font-medium">{selectedTask.projectName || 'Inbox'}</span>
              <ChevronRight className="h-3 w-3" />
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><MoreVertical className="h-5 w-5" /></button>
              <button onClick={() => setSelectedTaskId(null)} className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-lg"><X className="h-5 w-5" /></button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            
            {/* Title Area */}
            <div className="flex items-start gap-4">
              <button 
                onClick={() => toggleTask(selectedTask.id)}
                className="mt-1 transition-transform active:scale-90"
              >
                {selectedTask.completed 
                  ? <CheckCircle2 className="h-7 w-7 text-[#db4c3f]" strokeWidth={2.5} /> 
                  : <Circle className="h-7 w-7 text-slate-500 hover:text-white" strokeWidth={2} />
                }
              </button>
              <h2 className={`text-2xl font-bold leading-tight ${selectedTask.completed ? 'line-through text-slate-500' : 'text-white'}`}>
                {selectedTask.title}
              </h2>
            </div>

            {/* Task Metadata */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 group cursor-pointer">
                <CalendarIcon className="h-5 w-5 text-slate-400 group-hover:text-white transition-colors" />
                <div className="flex flex-col">
                  <span className="text-[15px] text-slate-200">
                    {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No date'}
                    {selectedTask.completedAt && ` · Completed at ${selectedTask.completedAt.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' })}`}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group cursor-pointer">
                <Flag className={`h-5 w-5 ${selectedTask.priority === 1 ? 'text-[#db4c3f] fill-[#db4c3f]' : 'text-slate-400'}`} />
                <span className="text-[15px] text-slate-200">Priority {selectedTask.priority || 4}</span>
              </div>
            </div>

            {/* Sub-tasks Section (Progress 2/2 style) */}
            <div className="pt-6 border-t border-white/5">
              <div 
                className="flex items-center justify-between py-2 cursor-pointer group mb-2"
                onClick={() => setIsSubtasksExpanded(!isSubtasksExpanded)}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[15px] font-bold text-white">Sub-tasks</span>
                  {selectedTask.subTasks && selectedTask.subTasks.length > 0 && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{getSubtaskStats(selectedTask)}</span>
                    </div>
                  )}
                </div>
                <div className="text-slate-500 group-hover:text-white transition-colors">
                  {isSubtasksExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </div>
              </div>

              {isSubtasksExpanded && (
                <div className="space-y-1">
                  {selectedTask.subTasks?.map(st => (
                    <div 
                      key={st.id} 
                      className="flex items-center gap-4 p-2 -ml-2 rounded-lg hover:bg-white/5 transition-colors group"
                    >
                      <button 
                        onClick={(e) => { e.stopPropagation(); updateSubTask(selectedTask.id, st.id, { completed: !st.completed }); }}
                        className={`${st.completed ? 'text-slate-600' : 'text-slate-500 hover:text-white'}`}
                      >
                        {st.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                      </button>
                      <span className={`text-[14px] flex-1 ${st.completed ? 'line-through text-slate-600' : 'text-slate-300'}`}>
                        {st.title}
                      </span>
                    </div>
                  ))}
                  <button className="flex items-center gap-4 p-2 -ml-2 w-full text-slate-500 hover:text-[#db4c3f] transition-colors mt-2">
                    <Plus className="h-5 w-5" />
                    <span className="text-[14px]">Add sub-task</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Comment Bar (Matches Screenshot) */}
          <div className="p-4 border-t border-white/5 bg-[#1a1c1d] pb-8">
            <div className="relative group">
              <input 
                type="text"
                placeholder="Add a comment"
                className="w-full bg-[#2a2c2d] border border-white/5 rounded-full px-5 py-3 text-[14px] text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-white/20 transition-all"
              />
              <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors p-1">
                <Paperclip className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
