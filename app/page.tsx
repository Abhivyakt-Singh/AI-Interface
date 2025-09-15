'use client';

import React, { useEffect } from 'react';
import { AppProvider, useApp } from '@/contexts/AppContext';
import { Sidebar } from '@/components/Sidebar';
import { ModelSelector } from '@/components/ModelSelector';
import { ParametersPanel } from '@/components/ParametersPanel';
import { ChatArea } from '@/components/ChatArea';
import { PromptTemplate } from '@/lib/types';

function MainContent() {
  const { dispatch, createNewSession, currentSession } = useApp();

  // Load templates on mount
  useEffect(() => {
    const loadTemplates = async () => {
      try {
        const response = await fetch('/api/templates');
        const data = await response.json();
        if (data.success) {
          dispatch({ type: 'SET_TEMPLATES', payload: data.data });
        }
      } catch (error) {
        console.error('Failed to load templates:', error);
      }
    };

    loadTemplates();
  }, [dispatch]);

  // Create initial session if none exists
  useEffect(() => {
    if (!currentSession) {
      createNewSession();
    }
  }, [currentSession, createNewSession]);

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Left Panel - Model & Parameters */}
        <div className="w-80 border-r border-border bg-card/50 p-6 overflow-y-auto">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">Model Selection</h3>
              <ModelSelector />
            </div>
            
            <ParametersPanel />
          </div>
        </div>

        {/* Center Panel - Chat Area */}
        <div className="flex-1 flex flex-col">
          <ChatArea />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}