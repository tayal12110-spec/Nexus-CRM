
import React, { useState } from 'react';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Contacts } from './components/Contacts';
import { Accounts } from './components/Accounts';
import { Subscription } from './components/Subscription';
import { Softphone } from './components/Softphone';
import { Sales } from './components/Sales';
import { Tasks } from './components/Tasks';
import { Notes } from './components/Notes';
import { FiltersAndLabels } from './components/FiltersAndLabels';
import { CompletedTasks } from './components/CompletedTasks';
import { AddProject } from './components/AddProject';
import { Templates } from './components/Templates';
import { AddFolder } from './components/AddFolder';

// Placeholder for sections under development
const PlaceholderPage: React.FC<{ title: string; icon?: string }> = ({ title, icon }) => (
  <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in">
    <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
       <span className="text-4xl">🚧</span>
    </div>
    <h1 className="text-3xl font-bold text-slate-800 mb-3">{title}</h1>
    <p className="text-slate-500 max-w-md mx-auto mb-8">
      This module is currently being built. Check back soon for AI-powered features in this section.
    </p>
    <button className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium transition-colors">
      Return Home
    </button>
  </div>
);

const AppContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch(activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'inbox': return <Tasks view="inbox" />;
      case 'today': return <Tasks view="today" />;
      case 'upcoming': return <Tasks view="upcoming" />;
      case 'filters-labels': return <FiltersAndLabels />;
      case 'completed': return <CompletedTasks />;
      case 'tasks': return <Tasks view="inbox" />; // Default fallback
      case 'notes': return <Notes />;
      case 'contacts': return <Contacts />;
      case 'accounts': return <Accounts />;
      case 'sales': return <Sales />;
      case 'add-project': return (
        <AddProject 
          onBack={() => setActiveTab('inbox')} 
          onSave={(project) => {
            console.log('Project Saved:', project);
            setActiveTab('inbox');
          }} 
        />
      );
      case 'add-folder': return (
        <AddFolder 
          onBack={() => setActiveTab('inbox')} 
          onSave={(folder) => {
            console.log('Folder Saved:', folder);
            setActiveTab('inbox');
          }} 
        />
      );
      case 'templates': return (
        <Templates onBack={() => setActiveTab('inbox')} />
      );
      case 'service': return <PlaceholderPage title="Service & Support" />;
      case 'marketing': return <PlaceholderPage title="Marketing Campaigns" />;
      case 'commerce': return <PlaceholderPage title="Commerce Hub" />;
      case 'canvas': return <PlaceholderPage title="Generative Canvas" />;
      case 'subscription': return <Subscription />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
      <Softphone />
    </Layout>
  );
};

export default function App() {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
}
