
import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { 
  Briefcase, Users, Star, Crown, ChevronDown, Plus, X, 
  Lightbulb, Settings, Sparkles, LayoutList, Building2, UserCircle,
  CheckCircle2, Circle, Calendar as CalendarIcon, MapPin, Tag, Edit3, MoreVertical
} from 'lucide-react';
import { CRMTask } from '../types';

export const Dashboard: React.FC = () => {
  const { contacts, deals, tasks, toggleTask, addTask } = useData();
  
  // Specific mock data for "My Contacts" widget based on screenshot
  const myContacts = contacts.filter(c => c.name.includes('Vikkyg') || c.id === 'c1');

  // Group Tasks Logic for Dashboard Inbox
  const groupedTasks = useMemo(() => {
    const groups = {
        overdue: [] as CRMTask[],
        today: [] as CRMTask[],
        upcoming: [] as CRMTask[],
        noDate: [] as CRMTask[],
    };

    const today = new Date();
    today.setHours(0,0,0,0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    tasks.filter(t => !t.completed).forEach(task => {
        if (!task.dueDate) {
          groups.noDate.push(task);
          return;
        }
        const d = new Date(task.dueDate);
        d.setHours(0,0,0,0);

        if (d < today) groups.overdue.push(task);
        else if (d.getTime() === today.getTime()) groups.today.push(task);
        else groups.upcoming.push(task);
    });
    return groups;
  }, [tasks]);

  return (
    <div className="p-4 max-w-7xl mx-auto space-y-4 mt-8 pb-20">
      
      {/* Welcome Section */}
      <div className="bg-white rounded-lg p-5 shadow-sm border border-slate-200">
        <div className="flex justify-between items-start mb-6">
           <div>
             <button className="text-slate-400 hover:bg-slate-100 p-1 rounded -ml-2 mb-1">
               <ChevronDown className="h-4 w-4" />
             </button>
             <h2 className="text-2xl font-light text-slate-700">Welcome, Trial</h2>
             <p className="text-sm text-slate-500 mt-1">Check out these suggestions to kick off your day.</p>
           </div>
           <button className="text-sm text-blue-600 font-medium hover:underline">View All Cards</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
           {/* Card 1 */}
           <div className="bg-white border border-slate-200 rounded-lg p-4 relative shadow-sm hover:shadow-md transition-shadow">
              <button className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>
              <div className="flex gap-3">
                 <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 text-white">
                    <Lightbulb className="h-5 w-5 fill-current" />
                 </div>
                 <div>
                    <h3 className="text-blue-600 font-medium text-sm mb-1 cursor-pointer hover:underline">Create your first lead</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Let us show you how easy it is to convert your leads into contacts, accounts, and opportunities.</p>
                 </div>
              </div>
           </div>
           {/* Card 2 */}
           <div className="bg-white border border-slate-200 rounded-lg p-4 relative shadow-sm hover:shadow-md transition-shadow">
              <button className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>
              <div className="flex gap-3">
                 <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0 text-white">
                    <Settings className="h-5 w-5" />
                 </div>
                 <div>
                    <h3 className="text-blue-600 font-medium text-sm mb-1 cursor-pointer hover:underline">Turn on marketing features <span className="inline-block"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></span></h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Access powerful tools to reach new audiences and engage customers.</p>
                 </div>
              </div>
           </div>
           {/* Card 3 */}
           <div className="bg-white border border-slate-200 rounded-lg p-4 relative shadow-sm hover:shadow-md transition-shadow">
              <button className="absolute top-2 right-2 text-slate-400 hover:text-slate-600"><X className="h-4 w-4" /></button>
              <div className="flex gap-3">
                 <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center shrink-0 text-white">
                    <Sparkles className="h-5 w-5 fill-current" />
                 </div>
                 <div>
                    <h3 className="text-blue-600 font-medium text-sm mb-1 cursor-pointer hover:underline">Visualize your data with AI <span className="inline-block"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg></span></h3>
                    <p className="text-xs text-slate-500 leading-relaxed">Enable a preview of Generative Canvas and ask AI to pull together the information you're looking for.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      {/* Main Widgets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         
         {/* My Leads */}
         <div className="bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col h-80">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-lg">
               <div className="flex items-center gap-2">
                  <div className="bg-blue-500 p-1 rounded-sm text-white"><Star className="h-3 w-3 fill-current" /></div>
                  <span className="font-bold text-sm text-slate-700">My Leads</span>
               </div>
               <div className="flex items-center gap-2">
                  <button className="p-1 text-slate-400 hover:bg-slate-200 rounded"><span className="sr-only">Search</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
                  <button className="bg-white border border-slate-300 text-xs font-medium px-2 py-1 rounded text-slate-600 hover:bg-slate-50 flex items-center gap-1">New</button>
               </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
               <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-4 relative">
                  <div className="absolute top-0 right-0 w-6 h-6 bg-orange-400 rounded-full flex items-center justify-center transform translate-x-1 -translate-y-1">
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </div>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>
               </div>
               <p className="text-sm text-slate-500">Track progress as you qualify leads.</p>
            </div>
            <div className="p-2 border-t border-slate-100 text-center">
               <button className="text-xs text-blue-600 hover:underline">View Report</button>
               <span className="text-xs text-slate-400 float-right mt-0.5 flex items-center gap-1">As of Today at 12:20 pm <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/></svg></span>
            </div>
         </div>

         {/* My Opportunities */}
         <div className="bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col h-80">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-lg">
               <div className="flex items-center gap-2">
                  <div className="bg-orange-500 p-1 rounded-sm text-white"><Crown className="h-3 w-3 fill-current" /></div>
                  <span className="font-bold text-sm text-slate-700">My Opportunities</span>
               </div>
               <div className="flex items-center gap-2">
                   <button className="p-1 text-slate-400 hover:bg-slate-200 rounded"><span className="sr-only">Search</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
                   <button className="bg-white border border-slate-300 text-xs font-medium px-2 py-1 rounded text-slate-600 hover:bg-slate-50 flex items-center gap-1">New <ChevronDown className="h-3 w-3" /></button>
               </div>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
               <div className="w-24 h-24 bg-orange-50 rounded-full flex items-center justify-center mb-4 relative">
                   <div className="absolute top-0 left-0 w-6 h-6 transform -translate-x-1 -translate-y-1">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="#a855f7" stroke="none"><path d="M12 2l2 5h5l-4 4 2 6-5-3-5 3 2-6-4-4h5z"/></svg>
                   </div>
                   <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="1.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
               </div>
               <p className="text-sm text-slate-500">View your deals to keep them moving.</p>
            </div>
            <div className="p-2 border-t border-slate-100 text-center">
               <button className="text-xs text-blue-600 hover:underline">View Report</button>
               <span className="text-xs text-slate-400 float-right mt-0.5 flex items-center gap-1">As of Today at 12:20 pm <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/></svg></span>
            </div>
         </div>

         {/* My Contacts */}
         <div className="bg-white border border-slate-200 rounded-lg shadow-sm flex flex-col h-80">
            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-slate-50 rounded-t-lg">
               <div className="flex items-center gap-2">
                  <div className="bg-purple-600 p-1 rounded-sm text-white"><Users className="h-3 w-3 fill-current" /></div>
                  <span className="font-bold text-sm text-slate-700">My Contacts</span>
               </div>
               <div className="flex items-center gap-2">
                   <button className="p-1 text-slate-400 hover:bg-slate-200 rounded"><span className="sr-only">Search</span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></button>
                   <button className="bg-white border border-slate-300 text-xs font-medium px-2 py-1 rounded text-slate-600 hover:bg-slate-50 flex items-center gap-1">New <ChevronDown className="h-3 w-3" /></button>
               </div>
            </div>
            <div className="flex-1 overflow-auto">
               <table className="w-full text-left text-xs">
                 <thead className="bg-slate-50 text-slate-500">
                    <tr>
                       <th className="px-3 py-2 font-normal">First Name</th>
                       <th className="px-3 py-2 font-normal">Last Name</th>
                       <th className="px-3 py-2 font-normal">Email</th>
                    </tr>
                 </thead>
                 <tbody>
                    {myContacts.map(contact => {
                        const [first, last] = contact.name.split(' ');
                        return (
                           <tr key={contact.id} className="border-b border-slate-100 hover:bg-slate-50">
                              <td className="px-3 py-2 text-blue-600 hover:underline cursor-pointer">{first}</td>
                              <td className="px-3 py-2 text-slate-700">{last}</td>
                              <td className="px-3 py-2 text-slate-700">{contact.email === '-' ? '-' : contact.email}</td>
                           </tr>
                        );
                    })}
                 </tbody>
               </table>
            </div>
            <div className="p-2 border-t border-slate-100 text-center">
               <button className="text-xs text-blue-600 hover:underline">View Report</button>
               <span className="text-xs text-slate-400 float-right mt-0.5 flex items-center gap-1">As of Today at 12:20 pm <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3"/></svg></span>
            </div>
         </div>
      </div>

      {/* Inbox (Replaces To Do List) */}
      <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
         <div className="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-lg">
             <div className="flex items-center gap-2">
                <button className="text-slate-400"><LayoutList className="h-4 w-4" /></button>
                <span className="font-bold text-sm text-slate-700">Inbox</span>
             </div>
             <div className="flex items-center gap-2">
                <button 
                    /* @google/genai fix: Added missing required property 'dueDate' to the addTask parameter */
                    onClick={() => addTask({ title: 'New Task', priority: 4, completed: false, dueDate: new Date() })}
                    className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 flex items-center gap-1"
                >
                    <Plus className="h-3 w-3" /> Add Task
                </button>
             </div>
         </div>
         
         <div className="h-80 overflow-y-auto custom-scrollbar p-4 flex flex-col gap-6">
            {/* Inbox Content */}
            {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-slate-400">
                    <p>No tasks in inbox.</p>
                </div>
            ) : (
                <>
                    {/* Overdue Section */}
                    {groupedTasks.overdue.length > 0 && (
                        <div>
                            <div className="flex items-center justify-between mb-2 border-b border-slate-100 pb-1">
                                <h3 className="font-bold text-xs text-[#d1453b]">Overdue</h3>
                            </div>
                            <div className="space-y-0">
                                {groupedTasks.overdue.map((task) => (
                                    <DashboardTaskItem key={task.id} task={task} toggleTask={toggleTask} isOverdue={true} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Today Section */}
                    {groupedTasks.today.length > 0 && (
                        <div>
                            <div className="flex items-center justify-between mb-2 border-b border-slate-100 pb-1">
                                <h3 className="font-bold text-xs text-slate-700">Today</h3>
                            </div>
                            <div className="space-y-0">
                                {groupedTasks.today.map((task) => (
                                    <DashboardTaskItem key={task.id} task={task} toggleTask={toggleTask} />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Upcoming/No Date Section */}
                    {(groupedTasks.upcoming.length > 0 || groupedTasks.noDate.length > 0) && (
                        <div>
                            <div className="flex items-center justify-between mb-2 border-b border-slate-100 pb-1">
                                <h3 className="font-bold text-xs text-slate-700">Upcoming & No Date</h3>
                            </div>
                            <div className="space-y-0">
                                {groupedTasks.upcoming.map((task) => (
                                    <DashboardTaskItem key={task.id} task={task} toggleTask={toggleTask} />
                                ))}
                                {groupedTasks.noDate.map((task) => (
                                    <DashboardTaskItem key={task.id} task={task} toggleTask={toggleTask} />
                                ))}
                            </div>
                        </div>
                    )}
                </>
            )}
         </div>

         <div className="p-2 border-t border-slate-100 flex justify-between items-center text-xs bg-slate-50 rounded-b-lg">
            <button className="text-blue-600 hover:underline">View All Tasks</button>
            <span className="text-slate-400 flex items-center gap-1">Updated just now</span>
         </div>
      </div>
    </div>
  );
};

// TaskItem Component adapted for Dashboard
interface DashboardTaskItemProps {
  task: CRMTask;
  toggleTask: (id: string) => void;
  isOverdue?: boolean;
}

const DashboardTaskItem: React.FC<DashboardTaskItemProps> = ({ task, toggleTask, isOverdue }) => {
    return (
        <div className="group flex items-start gap-3 py-2.5 border-b border-slate-50 hover:bg-slate-50 cursor-pointer -mx-2 px-2 rounded transition-colors">
            <button 
                onClick={(e) => { e.stopPropagation(); toggleTask(task.id); }}
                className="mt-0.5 text-slate-400 hover:text-slate-600 transition-colors"
            >
                {task.completed ? <CheckCircle2 className="h-4 w-4 text-green-600" /> : <Circle className="h-4 w-4" />}
            </button>
            
            <div className="flex-1 min-w-0">
                <p className={`text-sm leading-snug text-slate-800 ${task.completed ? 'line-through text-slate-400' : ''}`}>
                    {task.title}
                </p>
                
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                    {task.dueDate && (
                        <div className={`flex items-center gap-1 text-[10px] ${isOverdue ? 'text-[#d1453b]' : 'text-slate-500'}`}>
                            <CalendarIcon className="h-3 w-3" />
                            <span>
                                {new Date(task.dueDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                            </span>
                        </div>
                    )}
                    
                    {task.projectName && (
                        <div className="flex items-center gap-1 text-[10px] text-slate-400">
                            <span>#{task.projectName}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
