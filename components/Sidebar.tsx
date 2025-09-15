'use client';

import React, { useState, useEffect } from 'react';
import { Plus, MessageSquare, X, Menu, Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { ChatSession } from '@/lib/types';

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export function Sidebar() {
  const { 
    sessions, 
    currentSession, 
    dispatch, 
    createNewSession, 
    sidebarOpen, 
    toggleSidebar, 
    theme, 
    setTheme 
  } = useApp();

  const handleSessionClick = (session: ChatSession) => {
    dispatch({ type: 'SET_CURRENT_SESSION', payload: session });
  };

  const getSessionTitle = (session: ChatSession) => {
    if (session.messages.length > 0) {
      const firstMessage = session.messages.find(m => m.role === 'user');
      return firstMessage?.content
        ? firstMessage.content.slice(0, 50) + (firstMessage.content.length > 50 ? '...' : '')
        : 'New Chat';
    }
    return 'New Chat';
  };

  const ThemeIcon = themeIcons[theme];

  const cycleTheme = () => {
    const themes: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={toggleSidebar}
        className="lg:hidden fixed top-4 left-4 z-50"
      >
        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>

      {/* Backdrop for mobile */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-40 w-80 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:transform-none
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                AI Interface
              </h1>
              <Button
                variant="ghost"
                size="sm"
                onClick={cycleTheme}
                className="w-8 h-8 p-0"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
              >
                <ThemeIcon className="w-4 h-4" />
              </Button>
            </div>
            
            <Button 
              onClick={createNewSession}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-0"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Chat
            </Button>
          </div>

          {/* Chat Sessions */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {sessions.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No conversations yet</p>
                </div>
              ) : (
                sessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => handleSessionClick(session)}
                    className={`
                      w-full text-left p-3 rounded-lg transition-all duration-200 hover:bg-accent/50 group
                      ${currentSession?.id === session.id ? 'bg-accent border border-border' : 'border border-transparent'}
                    `}
                  >
                    <div className="flex items-start space-x-3">
                      <MessageSquare className="w-4 h-4 mt-0.5 text-muted-foreground group-hover:text-foreground transition-colors" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{getSessionTitle(session)}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-muted-foreground">
                            {session.messages.length} messages
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(session.updatedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Built with Next.js & Tailwind CSS</p>
              <p>Theme: <span className="capitalize">{theme}</span></p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}