import React, { useState, useEffect } from 'react';
import { InitialSetup } from './components/InitialSetup';
import { MainWorkspace } from './components/MainWorkspace';
import { exportToCSV } from './utils/exportData';
import type { Store, Section, TaskRecord } from './types';

type AppView = 'setup' | 'workspace';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('setup');
  const [initialConfig, setInitialConfig] = useState<{
    store: Store;
    collaboratorType: 'interno' | 'externo';
    section: Section;
  } | null>(null);
  
  const [taskRecords, setTaskRecords] = useState<TaskRecord[]>([]);

  // Load records from localStorage on startup
  useEffect(() => {
    const savedRecords = localStorage.getItem('jumbo-task-records');
    if (savedRecords) {
      try {
        setTaskRecords(JSON.parse(savedRecords));
      } catch (error) {
        console.error('Error loading saved records:', error);
      }
    }
  }, []);

  // Save records to localStorage whenever taskRecords changes
  useEffect(() => {
    localStorage.setItem('jumbo-task-records', JSON.stringify(taskRecords));
  }, [taskRecords]);

  const handleSetupComplete = (config: {
    store: Store;
    collaboratorType: 'interno' | 'externo';
    section: Section;
  }) => {
    setInitialConfig(config);
    setCurrentView('workspace');
  };

  const handleTaskComplete = (record: Omit<TaskRecord, 'id'>) => {
    const newRecord: TaskRecord = {
      ...record,
      id: crypto.randomUUID(),
    };
    
    setTaskRecords(prev => [...prev, newRecord]);
  };

  const handleNewSetup = () => {
    setInitialConfig(null);
    setCurrentView('setup');
  };

  if (currentView === 'setup') {
    return <InitialSetup onSetupComplete={handleSetupComplete} />;
  }

  if (currentView === 'workspace' && initialConfig) {
    return (
      <MainWorkspace
        initialConfig={initialConfig}
        onTaskComplete={handleTaskComplete}
        taskRecords={taskRecords}
        onNewSetup={handleNewSetup}
      />
    );
  }

  return null;
}

export default App;