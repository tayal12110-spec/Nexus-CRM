
import { DealStage, Contact, Deal, Activity, Account, Filter, Label } from './types';

// In a real app, these would come from Supabase
export const MOCK_CONTACTS: Contact[] = [
  {
    id: 'c1',
    name: 'Vikkyg21 Gupta',
    email: '-',
    phone: '',
    company: 'Tit',
    position: '',
    status: 'Lead',
    lastContacted: new Date('2023-10-25'),
    tags: ['New Lead', 'High Priority'],
  },
  {
    id: 'c2',
    name: 'Sarah Connor',
    email: 'sarah@skynet.com',
    phone: '+1 (555) 123-4567',
    company: 'TechNoir',
    position: 'CTO',
    status: 'Lead',
    lastContacted: new Date('2023-10-25'),
    tags: ['Tech'],
  },
  {
    id: 'c3',
    name: 'John Anderson',
    email: 'neo@matrix.io',
    phone: '+1 (555) 987-6543',
    company: 'MetaCortex',
    position: 'Lead Developer',
    status: 'Customer',
    lastContacted: new Date('2023-10-28'),
    tags: ['VIP'],
  },
];

export const MOCK_ACCOUNTS: Account[] = [
  {
    id: 'ac1',
    name: 'Tit',
    phone: '',
    ownerAlias: 'TTIT',
    website: '',
    industry: 'Technology',
    tags: []
  },
  {
    id: 'ac2',
    name: 'TechNoir',
    phone: '+1 (555) 123-4567',
    ownerAlias: 'TTIT',
    website: 'technoir.net',
    industry: 'Technology',
    tags: []
  },
  {
    id: 'ac3',
    name: 'MetaCortex',
    phone: '+1 (555) 987-0000',
    ownerAlias: 'TTIT',
    website: 'metacortex.com',
    industry: 'Software',
    tags: []
  }
];

export const MOCK_DEALS: Deal[] = [
  {
    id: 'd1',
    title: 'Enterprise License - TechNoir',
    value: 15000,
    stage: DealStage.NEGOTIATION,
    contactId: 'c1',
    ownerId: 'u1',
    expectedCloseDate: new Date('2023-12-15'),
  },
  {
    id: 'd2',
    title: 'Cloud Migration - MetaCortex',
    value: 45000,
    stage: DealStage.PROPOSAL,
    contactId: 'c2',
    ownerId: 'u1',
    expectedCloseDate: new Date('2023-11-30'),
  },
  {
    id: 'd3',
    title: 'Consulting Retainer',
    value: 5000,
    stage: DealStage.NEW,
    contactId: 'c3',
    ownerId: 'u1',
    expectedCloseDate: new Date('2024-01-15'),
  },
];

export const MOCK_ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    type: 'call',
    description: 'Introductory call with Sarah. Discussed security requirements.',
    timestamp: new Date('2023-10-25T14:30:00'),
    contactId: 'c1',
  },
  {
    id: 'a2',
    type: 'email',
    description: 'Sent proposal v1.2',
    timestamp: new Date('2023-10-26T10:15:00'),
    contactId: 'c2',
  },
];

export const MOCK_FILTERS: Filter[] = [
  { id: 'f1', name: "Today's Focus", color: 'text-[#e2a03f]', count: 1, isFavorite: true },
  { id: 'f2', name: "Today's Objectives", color: 'text-[#de4c4a]', count: 1, isFavorite: true },
  { id: 'f3', name: "Tomorrow's Focus", color: 'text-[#e2a03f]', count: 1, isFavorite: true },
  { id: 'f4', name: "Today's Personal Tasks", color: 'text-slate-400', count: 38, isFavorite: true },
  { id: 'f5', name: "Unscheduled", color: 'text-slate-400', count: 25, isFavorite: true },
  { id: 'f6', name: "All", color: 'text-slate-400', count: 38, isFavorite: true },
  { id: 'f7', name: "Assigned to me", color: 'text-slate-400', isFavorite: false },
  { id: 'f8', name: "3 day calendar", color: 'text-slate-400', count: 6, isFavorite: false },
  { id: 'f9', name: "Tasks older than 7 days", color: 'text-slate-400', count: 38, isFavorite: false },
  { id: 'f10', name: "High Impact", color: 'text-slate-400', isFavorite: true },
  { id: 'f11', name: "Tomorrow", color: 'text-slate-400', isFavorite: true },
];

export const MOCK_LABELS: Label[] = [
  { id: 'l1', name: "personal", count: 1, color: 'text-slate-500', isFavorite: false },
  { id: 'l2', name: "work", count: 1, color: 'text-[#de4c4a]', isFavorite: false },
  { id: 'l3', name: "Urgent", color: 'text-slate-500', isFavorite: false },
  { id: 'l4', name: "Important", color: 'text-slate-500', isFavorite: false },
  { id: 'l5', name: "deepwork", color: 'text-slate-500', isFavorite: false },
  { id: 'l6', name: "Communications", color: 'text-blue-500', isFavorite: false },
  { id: 'l7', name: "Admin", color: 'text-green-600', isFavorite: false },
  { id: 'l8', name: "Chores", color: 'text-green-600', isFavorite: false },
];

export const PLANS = [
  {
    name: 'Starter',
    price: 0,
    features: ['Up to 50 Contacts', 'Basic Pipeline', 'Community Support'],
    priceId: 'plan_free',
  },
  {
    name: 'Pro',
    price: 29,
    features: ['Unlimited Contacts', 'AI Call Coach', 'Advanced Analytics', 'Email Automation'],
    priceId: 'plan_pro',
  },
  {
    name: 'Enterprise',
    price: 99,
    features: ['Custom Integrations', 'Dedicated Support', 'SSO', 'Audit Logs'],
    priceId: 'plan_ent',
  },
];
