import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { useApp } from '../../contexts/AppContext';

export function Layout({ children }) {
  const { state } = useApp();
  const [activeTab, setActiveTab] = useState('dashboard');

  // Apply theme on mount and when theme changes
  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6">
          {React.cloneElement(children, { activeTab, setActiveTab })}
        </main>
      </div>
    </div>
  );
}

