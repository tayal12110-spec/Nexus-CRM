
import React, { useState } from 'react';
import { 
  Search, Bell, Settings, HelpCircle, Grip,
  Home as HomeIcon, Users, Building2, LineChart, Heart, ShoppingCart, 
  Sparkles, CheckSquare, ClipboardList, Plus,
  Zap, BarChart3, ChevronDown, ChevronRight, Inbox, Calendar, CalendarDays,
  LayoutGrid, CheckCircle2, Tag, Droplet, Hash, Lock, PanelLeft, PlusCircle,
  HelpCircle as QuestionMarkCircle, LogOut, User as UserIcon, Briefcase, FileText,
  ChevronUp, LayoutTemplate, Copy, Folder, Menu, Activity, PanelRight, ArrowRight
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { QuickSettings } from './QuickSettings';
import { SalesStagesWizard } from './SalesStagesWizard';
import { CustomFieldWizard } from './CustomFieldWizard';
import { UsersWizard } from './UsersWizard';
import { BusinessDetailsWizard } from './BusinessDetailsWizard';
import { FiscalYearWizard } from './FiscalYearWizard';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const NavRailItem = ({ icon: Icon, active, onClick }: { icon: any, active: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all relative group ${
      active ? 'bg-blue-50 text-blue-600' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
    }`}
  >
    {active && (
      <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-8 w-1 bg-[#0f172a] rounded-r-full"></div>
    )}
    <Icon className="w-[22px] h-[22px]" strokeWidth={2} />
  </button>
);

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  count, 
  active, 
  onClick, 
  iconColor, 
  className,
  rightContent 
}: any) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-[9px] text-[14px] transition-colors group select-none ${
      active ? 'bg-[#fff5f0] text-[#de4c4a]' : 'text-[#202020] hover:bg-black/5'
    } ${className || ''}`}
  >
    <div className="flex items-center gap-3">
      <Icon 
        className={`h-[18px] w-[18px] ${active ? 'text-[#de4c4a]' : (iconColor || 'text-slate-500')}`} 
        strokeWidth={active ? 2 : 1.5}
      />
      <span className={`${active ? 'font-medium' : 'font-normal'}`}>{label}</span>
    </div>
    {rightContent ? rightContent : (
      count !== undefined && (
        <span className={`text-[12px] ${label === 'Today' ? 'text-[#de4c4a]' : 'text-gray-400'}`}>
          {count}
        </span>
      )
    )}
  </button>
);

const SidebarSection = ({ title, children, defaultOpen = true, titleIcon: TitleIcon, onAddClick, addMenu }: any) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="mt-4">
       <div 
         className="flex items-center justify-between px-4 py-2 group cursor-pointer hover:bg-black/5" 
         onClick={() => setIsOpen(!isOpen)}
       >
          <div className="flex items-center gap-3">
             {TitleIcon ? (
                // Used for My Projects / Home type sections
                <TitleIcon /> 
             ) : (
                // Used for text-only headers like "Favorites"
                <span className="text-[14px] font-semibold text-gray-500">{title}</span>
             )}
             {TitleIcon && <span className="text-[14px] font-semibold text-slate-700">{title}</span>}
          </div>
          
          <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
             {addMenu && (
               <div className="relative">
                 <button 
                   className="p-0.5 hover:bg-slate-200 rounded text-slate-500"
                   onClick={(e) => { e.stopPropagation(); setIsMenuOpen(!isMenuOpen); }}
                 >
                   <Plus className="h-4 w-4" />
                 </button>
                 {isMenuOpen && (
                   <>
                     <div className="fixed inset-0 z-[55]" onClick={(e) => { e.stopPropagation(); setIsMenuOpen(false); }} />
                     <div className="absolute top-full right-0 mt-1 w-52 bg-[#2a2c2d] text-white rounded-lg shadow-xl z-[60] py-1 animate-in fade-in zoom-in duration-100 origin-top-right overflow-hidden">
                        {addMenu}
                     </div>
                   </>
                 )}
               </div>
             )}
             <div className="text-slate-400">
               {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
             </div>
          </div>
       </div>
       {isOpen && <div className="mt-0.5">{children}</div>}
    </div>
  )
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const { user, logout, login, tasks, addTask, filters, labels } = useData();
  const [isQuickSettingsOpen, setIsQuickSettingsOpen] = useState(false);
  
  const [isSalesStagesOpen, setIsSalesStagesOpen] = useState(false);
  const [isCustomFieldOpen, setIsCustomFieldOpen] = useState(false);
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  const [isBusinessDetailsOpen, setIsBusinessDetailsOpen] = useState(false);
  const [isFiscalYearOpen, setIsFiscalYearOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Dynamic Counts
  const inboxCount = tasks.filter(t => !t.completed && !t.projectName).length || 24; 
  const todayCount = tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate).toDateString() === new Date().toDateString()).length || 11;

  const projectAddMenu = (
    <div className="flex flex-col">
      <button 
        className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-slate-200 hover:bg-white/10 transition-colors"
        onClick={() => { setActiveTab('add-project'); }}
      >
        <Hash className="h-4 w-4 text-slate-400" /> Add project
      </button>
      <button 
        className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-slate-200 hover:bg-white/10 transition-colors"
        onClick={() => { setActiveTab('templates'); }}
      >
        <LayoutTemplate className="h-4 w-4 text-slate-400" /> Browse templates
      </button>
      <button 
        className="w-full flex items-center gap-3 px-3 py-2 text-[13px] text-slate-200 hover:bg-white/10 transition-colors"
        onClick={() => { setActiveTab('add-folder'); }}
      >
        <Folder className="h-4 w-4 text-slate-400" /> Add folder
      </button>
    </div>
  );

  const favoriteFilters = filters.filter(f => f.isFavorite);
  const favoriteLabels = labels.filter(l => l.isFavorite);

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome to NexusCRM</h1>
          <p className="text-slate-500 mb-8">The AI-powered platform for modern sales teams.</p>
          <button 
            onClick={login}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all shadow-lg shadow-blue-200"
          >
            Login to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-white font-sans overflow-hidden">
      
      {/* 1. Desktop Navigation Rail (Hidden on small screens) */}
      <nav className="hidden md:flex w-[70px] bg-[#fdfdfd] flex-col items-center py-6 border-r border-slate-100 shrink-0 z-50">
         <div className="mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl font-mono shadow-sm">N</div>
         </div>

         <div className="flex-1 flex flex-col gap-6 w-full items-center">
            <NavRailItem 
               icon={CheckSquare} 
               active={['inbox', 'tasks', 'today', 'upcoming', 'filters-labels', 'completed', 'add-project', 'add-folder', 'templates'].includes(activeTab)} 
               onClick={() => { setActiveTab('inbox'); setIsSidebarOpen(true); }} 
            />
            <NavRailItem 
               icon={FileText} 
               active={activeTab === 'notes'} 
               onClick={() => { setActiveTab('notes'); setIsSidebarOpen(false); }} 
            />
            <NavRailItem 
               icon={Users} 
               active={activeTab === 'contacts'} 
               onClick={() => { setActiveTab('contacts'); setIsSidebarOpen(false); }} 
            />
            <NavRailItem 
               icon={Briefcase} 
               active={['accounts', 'sales', 'opportunities'].includes(activeTab)} 
               onClick={() => { setActiveTab('sales'); setIsSidebarOpen(false); }} 
            />
            <NavRailItem 
               icon={BarChart3} 
               active={activeTab === 'dashboard'} 
               onClick={() => { setActiveTab('dashboard'); setIsSidebarOpen(false); }} 
            />
         </div>
      </nav>

      {/* 2. Sidebar (Browse view) - LIGHT THEME */}
      <aside 
        className={`bg-[#fafafa] flex flex-col h-full transition-all duration-300 ease-in-out border-r border-slate-100 ${
          isSidebarOpen ? 'w-full md:w-[300px] opacity-100 translate-x-0' : 'w-0 opacity-0 -translate-x-full'
        } ${activeTab !== 'tasks' && !['inbox', 'today', 'upcoming', 'filters-labels', 'completed', 'add-project', 'add-folder', 'templates'].includes(activeTab) ? 'hidden' : ''}`}
      >
        <div className="w-full md:w-[300px] flex flex-col h-full relative">
            
            {/* Header: User Profile & Bell */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2 select-none h-14">
                <div className="flex items-center gap-3 cursor-pointer hover:bg-black/5 p-1.5 -ml-1 pr-2 rounded transition-colors" onClick={() => setIsQuickSettingsOpen(true)}>
                    <div className="w-7 h-7 bg-[#f27429] rounded-full flex items-center justify-center text-white font-bold text-sm shadow-sm">
                        V
                    </div>
                    <span className="text-[14px] font-semibold text-slate-800">Vikrant</span>
                    <ChevronDown className="h-3.5 w-3.5 text-slate-500" />
                </div>
                <div className="flex items-center gap-1">
                    <button className="text-slate-500 hover:bg-black/5 p-2 rounded relative">
                        <Bell className="h-5 w-5" strokeWidth={1.5} />
                        {/* Orange dot */}
                        <div className="absolute top-2 right-2 w-2 h-2 bg-[#e2a03f] rounded-full border border-[#fafafa]" />
                    </button>
                    <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="text-slate-500 hover:bg-black/5 p-2 rounded"
                    >
                        <PanelLeft className="h-5 w-5" strokeWidth={1.5} />
                    </button>
                </div>
            </div>

            {/* List Content */}
            <div className="flex-1 overflow-y-auto custom-scrollbar pb-10">
                
                {/* Add Task Button */}
                <div className="px-4 py-2 mb-2 group cursor-pointer flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[#de4c4a] font-semibold text-[14px]">
                        <div className="bg-[#de4c4a] rounded-full p-0.5">
                            <Plus className="h-4 w-4 text-white" strokeWidth={3} />
                        </div>
                        Add task
                    </div>
                    <Activity className="h-5 w-5 text-[#de4c4a] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="space-y-[1px]">
                    <SidebarItem icon={Search} label="Search" />
                    <SidebarItem icon={Inbox} label="Inbox" count={inboxCount} active={activeTab === 'inbox'} onClick={() => setActiveTab('inbox')} />
                    <SidebarItem icon={Calendar} label="Today" count={todayCount} active={activeTab === 'today'} onClick={() => setActiveTab('today')} />
                    <SidebarItem icon={CalendarDays} label="Upcoming" active={activeTab === 'upcoming'} onClick={() => setActiveTab('upcoming')} />
                    <SidebarItem icon={LayoutGrid} label="Filters & Labels" active={activeTab === 'filters-labels'} onClick={() => setActiveTab('filters-labels')} />
                    <SidebarItem icon={CheckCircle2} label="Completed" active={activeTab === 'completed'} onClick={() => setActiveTab('completed')} />
                </div>

                {/* Favorites - DYNAMICALLY RENDERED FROM CONTEXT */}
                <SidebarSection 
                  title="Favorites" 
                  defaultOpen={true}
                >
                    {favoriteFilters.map(filter => (
                      <SidebarItem 
                        key={`filter-${filter.id}`}
                        icon={Droplet} 
                        label={filter.name} 
                        iconColor={filter.color} // Using the class string as is
                        count={filter.count}
                        onClick={() => { /* Navigate to filter logic */ }}
                      />
                    ))}
                    {favoriteLabels.map(label => (
                      <SidebarItem 
                        key={`label-${label.id}`}
                        icon={Tag} 
                        label={label.name} 
                        iconColor={label.color} 
                        count={label.count}
                        onClick={() => { /* Navigate to label logic */ }}
                      />
                    ))}
                    {favoriteFilters.length === 0 && favoriteLabels.length === 0 && (
                      <div className="px-4 py-2 text-xs text-slate-400">No favorites yet</div>
                    )}
                </SidebarSection>

                {/* My Projects */}
                <SidebarSection 
                  title="My Projects" 
                  titleIcon={() => <div className="rounded-[4px] bg-[#e2a03f] text-[10px] flex items-center justify-center text-white w-5 h-5 font-bold">V</div>}
                  addMenu={projectAddMenu}
                >
                    <SidebarItem icon={Hash} label="THIS WEEK" />
                    <SidebarItem icon={Hash} label="NEXT WEEK" />
                    <SidebarItem icon={Hash} label="THIS MONTH" />
                </SidebarSection>

                {/* Home */}
                <SidebarSection 
                  title="Home" 
                  titleIcon={() => <div className="rounded-[4px] bg-[#de4c4a] text-[10px] flex items-center justify-center text-white w-5 h-5 font-bold">H</div>}
                  addMenu={projectAddMenu}
                >
                    <SidebarItem icon={Hash} label="Set up your team" count={1} />
                    <SidebarItem icon={Hash} label="Grocerylist" />
                </SidebarSection>

            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100">
                <button className="flex items-center gap-3 text-slate-500 hover:text-slate-700 text-[14px]">
                    <QuestionMarkCircle className="h-5 w-5" />
                    Help & resources
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 h-full relative bg-white transition-all duration-300`}>
        {(!isSidebarOpen && ['inbox', 'tasks', 'today', 'upcoming', 'filters-labels', 'completed', 'add-project', 'add-folder', 'templates'].includes(activeTab)) && (
            <button 
                onClick={() => setIsSidebarOpen(true)}
                className="absolute top-4 left-4 z-50 p-2 text-slate-500 hover:bg-slate-100 rounded transition-colors"
            >
                <PanelRight className="h-6 w-6" strokeWidth={1.5} />
            </button>
        )}

        {/* Desktop Header */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-6 shrink-0 z-30 hidden md:flex">
          <div className={`flex items-center gap-4 flex-1 transition-all duration-300 ${!isSidebarOpen && ['inbox', 'tasks', 'today', 'upcoming', 'filters-labels', 'completed', 'add-project', 'add-folder', 'templates'].includes(activeTab) ? 'pl-10' : ''}`}>
             <h2 className="text-xl font-bold text-slate-800 capitalize">
                {activeTab === 'filters-labels' ? 'Filters & Labels' : activeTab === 'completed' ? 'Completed' : activeTab === 'add-project' ? 'Add Project' : activeTab === 'add-folder' ? 'Add Folder' : activeTab === 'templates' ? 'Templates' : activeTab}
             </h2>
          </div>

          <div className="flex items-center gap-3">
             <div className="p-2 px-4 border border-slate-200 rounded-full bg-slate-50 cursor-pointer hover:bg-slate-100 flex items-center gap-3 text-slate-400 w-80">
                <Search className="h-5 w-5" />
                <span className="text-[15px]">Search</span>
             </div>
             <button className="text-slate-400 p-2.5 hover:bg-slate-50 rounded-full transition-colors"><Plus className="h-7 w-7" /></button>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <div className="md:hidden h-20 bg-white border-t border-slate-200 flex items-center justify-around px-2 shrink-0 z-[60]">
          <button 
            onClick={() => { setActiveTab('inbox'); setIsSidebarOpen(false); }}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'inbox' ? 'text-[#de4c4a]' : 'text-slate-400'}`}
          >
            <Inbox className="h-6 w-6" />
            <span className="text-[10px] font-medium">Inbox</span>
          </button>
          
          <button 
            onClick={() => { setActiveTab('today'); setIsSidebarOpen(false); }}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'today' ? 'text-[#de4c4a]' : 'text-slate-400'}`}
          >
            <div className="relative">
                <Calendar className="h-6 w-6" />
                <span className="absolute inset-0 flex items-center justify-center text-[8px] font-bold mt-0.5">9</span>
            </div>
            <span className="text-[10px] font-medium">Today</span>
          </button>
          
          <button 
            onClick={() => { setActiveTab('upcoming'); setIsSidebarOpen(false); }}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'upcoming' ? 'text-[#de4c4a]' : 'text-slate-400'}`}
          >
            <CalendarDays className="h-6 w-6" />
            <span className="text-[10px] font-medium">Upcoming</span>
          </button>
          
          <button 
            onClick={() => { /* Navigate to Team logic */ }}
            className={`flex flex-col items-center gap-1 text-slate-400`}
          >
            <div className="w-6 h-6 bg-[#de4c4a] rounded-[4px] flex items-center justify-center text-white font-bold text-[10px]">H</div>
            <span className="text-[10px] font-medium">Team</span>
          </button>
          
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className={`flex flex-col items-center gap-1 transition-colors ${isSidebarOpen ? 'text-[#de4c4a]' : 'text-slate-400'}`}
          >
            <Menu className="h-6 w-6" />
            <span className="text-[10px] font-medium">Browse</span>
          </button>
      </div>

      <QuickSettings 
        isOpen={isQuickSettingsOpen} 
        onClose={() => setIsQuickSettingsOpen(false)} 
        onOpenFields={() => setIsCustomFieldOpen(true)}
        onOpenSalesStages={() => setIsSalesStagesOpen(true)}
        onOpenUsers={() => setIsUsersOpen(true)}
        onOpenBusinessDetails={() => setIsBusinessDetailsOpen(true)}
        onOpenFiscalYear={() => setIsFiscalYearOpen(true)}
        onNavigateBilling={() => setActiveTab('subscription')}
      />

      <SalesStagesWizard isOpen={isSalesStagesOpen} onClose={() => setIsSalesStagesOpen(false)} />
      <CustomFieldWizard isOpen={isCustomFieldOpen} onClose={() => setIsCustomFieldOpen(false)} />
      <UsersWizard isOpen={isUsersOpen} onClose={() => setIsUsersOpen(false)} />
      <BusinessDetailsWizard isOpen={isBusinessDetailsOpen} onClose={() => setIsBusinessDetailsOpen(false)} />
      <FiscalYearWizard isOpen={isFiscalYearOpen} onClose={() => setIsFiscalYearOpen(false)} />
    </div>
  );
};
