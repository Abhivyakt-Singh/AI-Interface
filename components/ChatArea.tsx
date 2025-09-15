'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, Copy, Download, RotateCcw, Clock, Zap, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';
import { ChatMessage } from '@/lib/types';
import { EXPORT_FORMATS } from '@/lib/constants';

interface ChatBubbleProps {
  message: ChatMessage;
  onCopy: (content: string) => void;
  onRegenerate?: () => void;
  isLatest?: boolean;
}

function ChatBubble({ message, onCopy, onRegenerate, isLatest }: ChatBubbleProps) {
  const isUser = message.role === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
      <div className={`max-w-[85%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`rounded-xl px-4 py-3 ${
          isUser 
            ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
            : 'bg-card border border-border'
        }`}>
          <div className="whitespace-pre-wrap break-words">{message.content}</div>
          
          {message.tokens && (
            <div className="flex items-center space-x-2 mt-2 text-xs opacity-70">
              <Zap className="w-3 h-3" />
              <span>{message.tokens} tokens</span>
              <Clock className="w-3 h-3" />
              <span>{new Date(message.timestamp).toLocaleTimeString()}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2 mt-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCopy(message.content)}
            className="text-xs h-6 px-2"
          >
            <Copy className="w-3 h-3 mr-1" />
            Copy
          </Button>
          
          {!isUser && isLatest && onRegenerate && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRegenerate}
              className="text-xs h-6 px-2"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Regenerate
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ChatArea() {
  const { currentSession, selectedModel, parameters, dispatch } = useApp();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentSession?.messages]);

  const sendMessage = async () => {
    if (!input.trim() || !selectedModel || isLoading) return;

    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    // Add user message to session
    if (currentSession) {
      dispatch({
        type: 'UPDATE_SESSION',
        payload: {
          id: currentSession.id,
          updates: {
            messages: [...currentSession.messages, userMessage],
            updatedAt: new Date(),
          }
        }
      });
    }

    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...(currentSession?.messages || []), userMessage],
          model: selectedModel.id,
          parameters,
        }),
      });

      if (!response.ok) throw new Error('Failed to get response');

      const data = await response.json();
      
      const assistantMessage: ChatMessage = {
        id: `msg_${Date.now()}`,
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        tokens: data.tokens,
        model: selectedModel.id,
      };

      if (currentSession) {
        dispatch({
          type: 'UPDATE_SESSION',
          payload: {
            id: currentSession.id,
            updates: {
              messages: [...currentSession.messages, userMessage, assistantMessage],
              updatedAt: new Date(),
            }
          }
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    // Could add a toast notification here
  };

  const handleExport = (format: string) => {
    if (!currentSession) return;

    let content = '';
    let mimeType = 'text/plain';
    let filename = `chat-${currentSession.id}`;

    switch (format) {
      case 'json':
        content = JSON.stringify(currentSession, null, 2);
        mimeType = 'application/json';
        filename += '.json';
        break;
      case 'markdown':
        content = currentSession.messages.map(msg => 
          `**${msg.role.toUpperCase()}**: ${msg.content}\n\n`
        ).join('');
        mimeType = 'text/markdown';
        filename += '.md';
        break;
      case 'txt':
        content = currentSession.messages.map(msg => 
          `${msg.role.toUpperCase()}: ${msg.content}\n\n`
        ).join('');
        filename += '.txt';
        break;
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const regenerateLastResponse = () => {
    if (!currentSession || currentSession.messages.length < 2) return;
    
    // Remove the last assistant message and regenerate
    const messages = currentSession.messages.slice(0, -1);
    const lastUserMessage = messages[messages.length - 1];
    
    if (lastUserMessage && lastUserMessage.role === 'user') {
      setInput(lastUserMessage.content);
      dispatch({
        type: 'UPDATE_SESSION',
        payload: {
          id: currentSession.id,
          updates: { messages: messages.slice(0, -1) }
        }
      });
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div>
          <h2 className="text-lg font-semibold">{currentSession?.title || 'New Chat'}</h2>
          {selectedModel && (
            <p className="text-sm text-muted-foreground">
              Using {selectedModel.name} • {currentSession?.messages.length || 0} messages
            </p>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {EXPORT_FORMATS.map((format) => (
            <Button
              key={format.value}
              variant="outline"
              size="sm"
              onClick={() => handleExport(format.value)}
              disabled={!currentSession || currentSession.messages.length === 0}
              className="text-xs"
            >
              <Download className="w-3 h-3 mr-1" />
              {format.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {!currentSession || currentSession.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-center">
            <div className="space-y-4">
              <div className="text-6xl">🤖</div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Ready to Chat</h3>
                <p className="text-muted-foreground">
                  Start a conversation with your AI assistant. Select a model and begin typing below.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {currentSession.messages.map((message, index) => (
              <ChatBubble
                key={message.id}
                message={message}
                onCopy={handleCopy}
                onRegenerate={
                  message.role === 'assistant' && index === currentSession.messages.length - 1
                    ? regenerateLastResponse
                    : undefined
                }
                isLatest={index === currentSession.messages.length - 1}
              />
            ))}
            
            {isLoading && (
              <div className="flex justify-start mb-6">
                <div className="bg-card border border-border rounded-xl px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                    <span className="text-sm text-muted-foreground">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            {error && (
              <div className="flex justify-start mb-6">
                <div className="bg-destructive/10 border border-destructive/20 rounded-xl px-4 py-3">
                  <div className="flex items-center space-x-2 text-destructive">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-sm">{error}</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Chat Input */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Type your message... (Enter to send, Shift+Enter for new line)"
              className="w-full resize-none p-3 pr-12 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '120px' }}
              disabled={isLoading || !selectedModel}
            />
            <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
              {input.length}
            </div>
          </div>
          <Button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading || !selectedModel}
            className="px-4"
          >
            <Send className="w-4 h-4" />
            <span className="sr-only">Send message</span>
          </Button>
        </div>
        
        {!selectedModel && (
          <p className="text-xs text-muted-foreground mt-2">
            Please select a model to start chatting
          </p>
        )}
      </div>
    </div>
  );
}