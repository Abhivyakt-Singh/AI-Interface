'use client';

import React, { useState, useEffect } from 'react';
import { Save, BookOpen, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/contexts/AppContext';
import { PromptTemplate } from '@/lib/types';

interface PromptEditorProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
}

export function PromptEditor({ value, onChange, onSubmit, disabled }: PromptEditorProps) {
  const { templates, addTemplate } = useApp();
  const [showTemplates, setShowTemplates] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);

  const filteredTemplates = templates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleTemplateSelect = (template: PromptTemplate) => {
    onChange(template.content);
    setSelectedTemplate(template);
    setShowTemplates(false);
  };

  const handleSaveTemplate = () => {
    if (!value.trim()) return;

    const templateName = prompt('Enter a name for this template:');
    if (!templateName) return;

    const templateDescription = prompt('Enter a description (optional):') || '';
    const templateTags = prompt('Enter tags (comma-separated, optional):')?.split(',').map(t => t.trim()).filter(Boolean) || [];

    addTemplate({
      name: templateName,
      description: templateDescription,
      content: value,
      category: 'Custom',
      tags: templateTags,
      isPublic: false,
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Prompt Editor</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowTemplates(!showTemplates)}
            className="text-xs"
          >
            <BookOpen className="w-3 h-3 mr-1" />
            Templates
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSaveTemplate}
            disabled={!value.trim()}
            className="text-xs"
          >
            <Save className="w-3 h-3 mr-1" />
            Save
          </Button>
        </div>
      </div>

      {showTemplates && (
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1"
            />
          </div>
          
          <div className="max-h-48 overflow-y-auto space-y-2">
            {filteredTemplates.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                {templates.length === 0 ? 'No templates saved yet' : 'No templates match your search'}
              </p>
            ) : (
              filteredTemplates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className="w-full text-left p-3 rounded-lg hover:bg-accent transition-colors border border-transparent hover:border-border"
                >
                  <div className="font-medium">{template.name}</div>
                  {template.description && (
                    <div className="text-sm text-muted-foreground mt-1">
                      {template.description}
                    </div>
                  )}
                  <div className="flex items-center space-x-2 mt-2">
                    <span className="text-xs bg-muted px-2 py-0.5 rounded">
                      {template.category}
                    </span>
                    {template.tags.map((tag) => (
                      <span key={tag} className="text-xs text-muted-foreground">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter your prompt here... (Cmd/Ctrl + Enter to send)"
          className="w-full min-h-[120px] p-4 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          disabled={disabled}
        />
        <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
          {value.length} characters
        </div>
      </div>

      {selectedTemplate && (
        <div className="text-xs text-muted-foreground">
          Using template: <strong>{selectedTemplate.name}</strong>
        </div>
      )}
    </div>
  );
}