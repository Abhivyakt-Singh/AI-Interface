'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, Cpu, Zap, Code, Image, Music } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { AIModel } from '@/lib/types';

const categoryIcons = {
  chat: Cpu,
  completion: Zap,
  code: Code,
  image: Image,
  audio: Music,
};

export function ModelSelector() {
  const { selectedModel, selectModel } = useApp();
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    fetchModels();
  }, []);

  const fetchModels = async () => {
    try {
      const response = await fetch('/api/models');
      const data = await response.json();
      setModels(data.data);
      if (data.data.length > 0 && !selectedModel) {
        selectModel(data.data[0]);
      }
    } catch (error) {
      console.error('Failed to fetch models:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleModelSelect = (model: AIModel) => {
    selectModel(model);
    setIsOpen(false);
  };

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-12 bg-muted rounded-lg"></div>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-3 bg-card border border-border rounded-lg hover:bg-accent/50 transition-colors focus:outline-none focus:ring-2 focus:ring-ring"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center space-x-3">
          {selectedModel && (
            <>
              {React.createElement(categoryIcons[selectedModel.category], {
                className: "w-5 h-5 text-muted-foreground"
              })}
              <div className="text-left">
                <div className="font-medium">{selectedModel.name}</div>
                <div className="text-sm text-muted-foreground">{selectedModel.provider}</div>
              </div>
            </>
          )}
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-64 overflow-y-auto">
          {models.map((model) => {
            const Icon = categoryIcons[model.category];
            return (
              <button
                key={model.id}
                onClick={() => handleModelSelect(model)}
                className="w-full flex items-center space-x-3 p-3 hover:bg-accent text-left transition-colors focus:outline-none focus:bg-accent"
                role="option"
                aria-selected={selectedModel?.id === model.id}
              >
                <Icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{model.name}</div>
                  <div className="text-sm text-muted-foreground truncate">{model.description}</div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-xs bg-muted px-2 py-0.5 rounded capitalize">
                      {model.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {model.maxTokens.toLocaleString()} tokens
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}