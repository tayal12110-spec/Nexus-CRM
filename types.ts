
export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum DealStage {
  NEW = 'New',
  QUALIFIED = 'Qualified',
  PROPOSAL = 'Proposal',
  NEGOTIATION = 'Negotiation',
  WON = 'Closed Won',
  LOST = 'Closed Lost',
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  isSubscribed: boolean;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  position: string;
  lastContacted?: Date;
  status: 'Lead' | 'Customer' | 'Churned';
  tags?: string[];
}

export interface Account {
  id: string;
  name: string;
  phone: string;
  website?: string;
  ownerAlias: string;
  industry?: string;
  tags?: string[];
}

export interface Deal {
  id: string;
  title: string;
  value: number;
  stage: DealStage;
  contactId: string;
  ownerId: string;
  expectedCloseDate: Date;
}

export interface Activity {
  id: string;
  type: 'call' | 'email' | 'meeting' | 'note';
  description: string;
  timestamp: Date;
  contactId: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  description?: string;
  dueDate?: Date;
  deadline?: Date;
  priority?: 1 | 2 | 3 | 4;
  labels?: string[];
  reminder?: string;
  location?: string;
  subTasks?: SubTask[];
}

export interface CRMTask {
  id: string;
  title: string;
  description?: string;
  dueDate: Date;
  deadline?: Date;
  priority: 1 | 2 | 3 | 4;
  completed: boolean;
  completedAt?: Date;
  relatedToId?: string;
  projectName?: string;
  subTasks?: SubTask[];
  createdAt?: Date;
  labels?: string[];
  reminder?: string;
  location?: string;
}

export interface CRMNote {
  id: string;
  title: string;
  content: string;
  updatedAt: Date;
  tags: string[];
  notebook?: string;
}

export interface Filter {
  id: string;
  name: string;
  color: string;
  count?: number;
  isFavorite: boolean;
  query?: string;
}

export interface Label {
  id: string;
  name: string;
  count?: number;
  color: string;
  isFavorite: boolean;
}

// Razorpay Types
export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  image?: string;
  handler: (response: any) => void;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  theme?: {
    color?: string;
  };
}
