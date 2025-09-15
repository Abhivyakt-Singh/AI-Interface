'use client';

import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const;

export function ThemeToggle() {
  const { theme, setTheme } = useApp();

  const currentThemeIndex = themes.findIndex(t => t.value === theme);
  const nextTheme = themes[(currentThemeIndex + 1) % themes.length];

  const handleToggle = () => {
    setTheme(nextTheme.value);
  };

  const CurrentIcon = themes.find(t => t.value === theme)?.icon || Monitor;

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleToggle}
      className="w-8 h-8 p-0"
      aria-label={`Switch to ${nextTheme.label} theme`}
      title={`Current: ${themes.find(t => t.value === theme)?.label} | Click for ${nextTheme.label}`}
    >
      <CurrentIcon className="w-4 h-4" />
    </Button>
  );
}