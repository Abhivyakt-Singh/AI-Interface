'use client';

import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { AppState, ChatSession, AIModel, PromptTemplate, ChatParameters } from '@/lib/types';
import { DEFAULT_PARAMETERS } from '@/lib/constants';

interface AppContextType extends AppState {
  dispatch: React.Dispatch<AppAction>;
  createNewSession: () => void;
  selectModel: (model: AIModel) => void;
  updateParameters: (params: Partial<ChatParameters>) => void;
  toggleSidebar: () => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  addTemplate: (template: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

type AppAction =
  | { type: 'SET_CURRENT_SESSION'; payload: ChatSession | null }
  | { type: 'ADD_SESSION'; payload: ChatSession }
  | { type: 'UPDATE_SESSION'; payload: { id: string; updates: Partial<ChatSession> } }
  | { type: 'SELECT_MODEL'; payload: AIModel }
  | { type: 'UPDATE_PARAMETERS'; payload: Partial<ChatParameters> }
  | { type: 'SET_TEMPLATES'; payload: PromptTemplate[] }
  | { type: 'ADD_TEMPLATE'; payload: PromptTemplate }
  | { type: 'SET_THEME'; payload: 'light' | 'dark' | 'system' }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_SIDEBAR_OPEN'; payload: boolean };

const initialState: AppState = {
  currentSession: null,
  sessions: [],
  selectedModel: null,
  parameters: DEFAULT_PARAMETERS,
  templates: [],
  theme: 'system',
  sidebarOpen: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_CURRENT_SESSION':
      return { ...state, currentSession: action.payload };
    
    case 'ADD_SESSION':
      return { 
        ...state, 
        sessions: [action.payload, ...state.sessions],
        currentSession: action.payload 
      };
    
    case 'UPDATE_SESSION':
      const updatedSessions = state.sessions.map(session =>
        session.id === action.payload.id 
          ? { ...session, ...action.payload.updates }
          : session
      );
      const updatedCurrentSession = state.currentSession?.id === action.payload.id
        ? { ...state.currentSession, ...action.payload.updates }
        : state.currentSession;
      
      return {
        ...state,
        sessions: updatedSessions,
        currentSession: updatedCurrentSession,
      };
    
    case 'SELECT_MODEL':
      return { ...state, selectedModel: action.payload };
    
    case 'UPDATE_PARAMETERS':
      return { 
        ...state, 
        parameters: { ...state.parameters, ...action.payload }
      };
    
    case 'SET_TEMPLATES':
      return { ...state, templates: action.payload };
    
    case 'ADD_TEMPLATE':
      return { 
        ...state, 
        templates: [action.payload, ...state.templates]
      };
    
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    
    case 'SET_SIDEBAR_OPEN':
      return { ...state, sidebarOpen: action.payload };
    
    default:
      return state;
  }
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load theme from localStorage and apply system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'system' | null;
    if (savedTheme) {
      dispatch({ type: 'SET_THEME', payload: savedTheme });
    }
  }, []);

  // Apply theme to document
  useEffect(() => {
    const root = window.document.documentElement;
    
    if (state.theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.toggle('dark', systemTheme === 'dark');
    } else {
      root.classList.toggle('dark', state.theme === 'dark');
    }
    
    localStorage.setItem('theme', state.theme);
  }, [state.theme]);

  // Handle sidebar on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        dispatch({ type: 'SET_SIDEBAR_OPEN', payload: true });
      } else {
        dispatch({ type: 'SET_SIDEBAR_OPEN', payload: false });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: `session_${Date.now()}`,
      title: 'New Chat',
      messages: [],
      model: state.selectedModel?.id || '',
      parameters: state.parameters,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_SESSION', payload: newSession });
  };

  const selectModel = (model: AIModel) => {
    dispatch({ type: 'SELECT_MODEL', payload: model });
  };

  const updateParameters = (params: Partial<ChatParameters>) => {
    dispatch({ type: 'UPDATE_PARAMETERS', payload: params });
  };

  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  };

  const setTheme = (theme: 'light' | 'dark' | 'system') => {
    dispatch({ type: 'SET_THEME', payload: theme });
  };

  const addTemplate = (template: Omit<PromptTemplate, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTemplate: PromptTemplate = {
      ...template,
      id: `template_${Date.now()}`,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    dispatch({ type: 'ADD_TEMPLATE', payload: newTemplate });
  };

  const contextValue: AppContextType = {
    ...state,
    dispatch,
    createNewSession,
    selectModel,
    updateParameters,
    toggleSidebar,
    setTheme,
    addTemplate,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}