
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Contact, Deal, Activity, User, UserRole, Account, CRMTask, CRMNote, SubTask, Filter, Label } from '../types';
import { MOCK_CONTACTS, MOCK_DEALS, MOCK_ACTIVITIES, MOCK_ACCOUNTS, MOCK_FILTERS, MOCK_LABELS } from '../constants';

interface DataContextType {
  user: User | null;
  contacts: Contact[];
  accounts: Account[];
  deals: Deal[];
  activities: Activity[];
  tasks: CRMTask[];
  notes: CRMNote[];
  filters: Filter[];
  labels: Label[];
  login: () => void;
  logout: () => void;
  subscribe: () => void;
  addContact: (contact: Omit<Contact, 'id'>) => void;
  addAccount: (account: Omit<Account, 'id'>) => void;
  addDeal: (deal: Omit<Deal, 'id'>) => void;
  addActivity: (activity: Omit<Activity, 'id'>) => void;
  addTask: (task: Omit<CRMTask, 'id'>) => void;
  updateTask: (id: string, updates: Partial<CRMTask>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateSubTask: (taskId: string, subTaskId: string, updates: Partial<SubTask>) => void;
  deleteSubTask: (taskId: string, subTaskId: string) => void;
  addNote: (note: Omit<CRMNote, 'id'>) => string;
  updateNote: (id: string, updates: Partial<CRMNote>) => void;
  deleteNote: (id: string) => void;
  updateDealStage: (id: string, stage: any) => void;
  updateContactTags: (ids: string[], tags: string[]) => void;
  updateAccountTags: (ids: string[], tags: string[]) => void;
  
  // Filter Methods
  addFilter: (filter: Omit<Filter, 'id'>) => void;
  updateFilter: (id: string, updates: Partial<Filter>) => void;
  deleteFilter: (id: string) => void;
  toggleFilterFavorite: (id: string) => void;

  // Label Methods
  addLabel: (label: Omit<Label, 'id'>) => void;
  updateLabel: (id: string, updates: Partial<Label>) => void;
  deleteLabel: (id: string) => void;
  toggleLabelFavorite: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [tasks, setTasks] = useState<CRMTask[]>([]);
  const [notes, setNotes] = useState<CRMNote[]>([]);
  const [filters, setFilters] = useState<Filter[]>([]);
  const [labels, setLabels] = useState<Label[]>([]);

  useEffect(() => {
    setContacts(MOCK_CONTACTS);
    setAccounts(MOCK_ACCOUNTS);
    setDeals(MOCK_DEALS);
    setActivities(MOCK_ACTIVITIES);
    setFilters(MOCK_FILTERS);
    setLabels(MOCK_LABELS);
    
    // Create some dates for completed tasks
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 4);

    setTasks([
      { 
        id: 't1', 
        title: 'Credit Card Transaction Alert', 
        description: "Transaction of Rs 5,655.38 on card ************9003 at RECALL on 24-DEC-25 at 18:43:01. If not done by you, block card by sending an email to reportfraud@canarabank.com with subject 'BLOCKCC <Last 6 digits of credit card>'. Alternatively, use Canara Ai1 app, Internet Banking, or call 1800 1030.",
        dueDate: new Date(2025, 11, 25), 
        priority: 1, 
        completed: false,
        createdAt: new Date(2025, 11, 25, 8, 16),
        subTasks: [
          { id: 'st1', title: 'Report any unauthorized spending to reportfraud@canarabank.com', completed: false, priority: 1, labels: ['Urgent'] },
          { id: 'st2', title: 'Block credit card through Canara Ai1 app', completed: false, priority: 2 },
          { id: 'st3', title: 'Block credit card through Internet Banking', completed: false },
          { id: 'st4', title: 'Block credit card by calling 24*7 Toll free number', completed: false, priority: 1 },
          { id: 'st5', title: 'Check recent statements', completed: false },
          { id: 'st6', title: 'Update password', completed: false },
          { id: 'st7', title: 'Enable two-factor authentication', completed: false, labels: ['Security'] },
          { id: 'st8', title: 'Monitor for further alerts', completed: false },
        ]
      },
      { id: 't2', title: 'Review Q4 Sales Projections', dueDate: new Date(Date.now() + 86400000), priority: 2, completed: false },
      { id: 't3', title: 'Master The Art of Focus – Full Audiobook Summary', dueDate: new Date(), priority: 4, completed: false },
      { id: 't4', title: 'Appointment for dr Puneet Varma to', dueDate: new Date(2025, 11, 26), priority: 3, completed: false },
      
      // Mock Completed Tasks matching the screenshot style
      { 
        id: 'ct1', 
        title: 'Meeting with Dr. Pankaj Panwar', 
        dueDate: yesterday, 
        priority: 2, 
        completed: true, 
        completedAt: new Date(yesterday.setHours(8, 28)), 
        projectName: 'Inbox' 
      },
      { 
        id: 'ct2', 
        title: 'Ask for bone injection date', 
        dueDate: yesterday, 
        priority: 3, 
        completed: true, 
        completedAt: new Date(yesterday.setHours(8, 28)), 
        projectName: 'Inbox' 
      },
      { 
        id: 'ct3', 
        title: 'Prpp test update', 
        dueDate: yesterday, 
        priority: 3, 
        completed: true, 
        completedAt: new Date(yesterday.setHours(8, 28)), 
        projectName: 'Inbox' 
      },
      { 
        id: 'ct4', 
        title: 'Kickstart your team projects with our popular templates 🚀', 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 58)), 
        projectName: 'Set up your team' 
      },
      { 
        id: 'ct5', 
        title: "Check out our Beginner's Guide to Teamwork in Todoist 📝", 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 58)), 
        projectName: 'Set up your team' 
      },
      { 
        id: 'ct6', 
        title: 'Watch the video walkthrough of team workspaces 🎥', 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 58)), 
        projectName: 'Set up your team' 
      },
      { 
        id: 'ct7', 
        title: "Archive this project when you're done!", 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 58)), 
        projectName: 'Set up your team' 
      },
      { 
        id: 'ct8', 
        title: 'Evernote', 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 57)), 
        projectName: 'Subscription' 
      },
      { 
        id: 'ct9', 
        title: 'Chat PDF', 
        dueDate: lastWeek, 
        priority: 4, 
        completed: true, 
        completedAt: new Date(lastWeek.setHours(17, 57)), 
        projectName: 'Subscription' 
      }
    ]);

    setNotes([
      { id: 'n1', title: 'Sales Strategy 2024', content: 'Focus on enterprise clients in the tech sector...', updatedAt: new Date(), tags: ['strategy'], notebook: 'Business' },
      { id: 'n2', title: 'Competitor Analysis', content: 'Main competitors are Salesforce and HubSpot...', updatedAt: new Date(Date.now() - 3600000), tags: ['research'], notebook: 'Market' },
    ]);
  }, []);

  const login = () => {
    setUser({
      id: 'u1',
      name: 'Alex Mercer',
      email: 'alex@nexus.crm',
      role: UserRole.ADMIN,
      isSubscribed: false,
      avatar: 'https://picsum.photos/200',
    });
  };

  const logout = () => setUser(null);

  const subscribe = () => {
    if (user) setUser({ ...user, isSubscribed: true });
  };

  const addContact = (contact: Omit<Contact, 'id'>) => {
    const newContact = { ...contact, id: Math.random().toString(36).substr(2, 9), tags: [] };
    setContacts(prev => [...prev, newContact]);
  };

  const addAccount = (account: Omit<Account, 'id'>) => {
    const newAccount = { ...account, id: Math.random().toString(36).substr(2, 9), tags: [] };
    setAccounts(prev => [...prev, newAccount]);
  };

  const addDeal = (deal: Omit<Deal, 'id'>) => {
    const newDeal = { ...deal, id: Math.random().toString(36).substr(2, 9) };
    setDeals(prev => [...prev, newDeal]);
  };

  const addActivity = (activity: Omit<Activity, 'id'>) => {
    const newActivity = { ...activity, id: Math.random().toString(36).substr(2, 9) };
    setActivities(prev => [newActivity, ...prev]);
  };

  const addTask = (task: Omit<CRMTask, 'id'>) => {
    const newTask = { ...task, id: Math.random().toString(36).substr(2, 9), createdAt: new Date() };
    setTasks(prev => [newTask, ...prev]);
  };

  const updateTask = (id: string, updates: Partial<CRMTask>) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const newCompleted = !t.completed;
        return { 
          ...t, 
          completed: newCompleted,
          completedAt: newCompleted ? new Date() : undefined
        };
      }
      return t;
    }));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const updateSubTask = (taskId: string, subTaskId: string, updates: Partial<SubTask>) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId && t.subTasks) {
        return {
          ...t,
          subTasks: t.subTasks.map(st => st.id === subTaskId ? { ...st, ...updates } : st)
        };
      }
      return t;
    }));
  };

  const deleteSubTask = (taskId: string, subTaskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId && t.subTasks) {
        return {
          ...t,
          subTasks: t.subTasks.filter(st => st.id !== subTaskId)
        };
      }
      return t;
    }));
  };

  const addNote = (note: Omit<CRMNote, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newNote = { ...note, id };
    setNotes(prev => [newNote, ...prev]);
    return id;
  };

  const updateNote = (id: string, updates: Partial<CRMNote>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date() } : n));
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  const updateDealStage = (id: string, stage: any) => {
    setDeals(prev => prev.map(d => d.id === id ? { ...d, stage } : d));
  };

  const updateContactTags = (ids: string[], tags: string[]) => {
    setContacts(prev => prev.map(c => {
      if (ids.includes(c.id)) {
        const updatedTags = Array.from(new Set([...(c.tags || []), ...tags]));
        return { ...c, tags: updatedTags };
      }
      return c;
    }));
  };

  const updateAccountTags = (ids: string[], tags: string[]) => {
    setAccounts(prev => prev.map(a => {
      if (ids.includes(a.id)) {
        const currentTags = a.tags || [];
        const updatedTags = Array.from(new Set([...currentTags, ...tags]));
        return { ...a, tags: updatedTags };
      }
      return a;
    }));
  };

  // Filter Methods
  const addFilter = (filter: Omit<Filter, 'id'>) => {
    const newId = Math.random().toString(36).substr(2, 9);
    setFilters(prev => [...prev, { ...filter, id: newId }]);
  };

  const updateFilter = (id: string, updates: Partial<Filter>) => {
    setFilters(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  };

  const deleteFilter = (id: string) => {
    setFilters(prev => prev.filter(f => f.id !== id));
  };

  const toggleFilterFavorite = (id: string) => {
    setFilters(prev => prev.map(f => f.id === id ? { ...f, isFavorite: !f.isFavorite } : f));
  };

  // Label Methods
  const addLabel = (label: Omit<Label, 'id'>) => {
    const newId = Math.random().toString(36).substr(2, 9);
    setLabels(prev => [...prev, { ...label, id: newId }]);
  };

  const updateLabel = (id: string, updates: Partial<Label>) => {
    setLabels(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const deleteLabel = (id: string) => {
    setLabels(prev => prev.filter(l => l.id !== id));
  };

  const toggleLabelFavorite = (id: string) => {
    setLabels(prev => prev.map(l => l.id === id ? { ...l, isFavorite: !l.isFavorite } : l));
  };

  return (
    <DataContext.Provider value={{ 
      user, contacts, accounts, deals, activities, tasks, notes, filters, labels,
      login, logout, subscribe, 
      addContact, addAccount, addDeal, addActivity, 
      addTask, updateTask, toggleTask, deleteTask, updateSubTask, deleteSubTask,
      addNote, updateNote, deleteNote,
      updateDealStage, updateContactTags, updateAccountTags,
      addFilter, updateFilter, deleteFilter, toggleFilterFavorite,
      addLabel, updateLabel, deleteLabel, toggleLabelFavorite
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useData must be used within DataProvider');
  return context;
};
