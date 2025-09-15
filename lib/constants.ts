import { ChatParameters } from './types';

export const DEFAULT_PARAMETERS: ChatParameters = {
  temperature: 0.7,
  maxTokens: 2048,
  topP: 1.0,
  frequencyPenalty: 0.0,
  presencePenalty: 0.0,
  stop: [],
};

export const PARAMETER_LIMITS = {
  temperature: { min: 0, max: 2, step: 0.1 },
  maxTokens: { min: 1, max: 8192, step: 1 },
  topP: { min: 0, max: 1, step: 0.05 },
  frequencyPenalty: { min: -2, max: 2, step: 0.1 },
  presencePenalty: { min: -2, max: 2, step: 0.1 },
};

export const MODEL_CATEGORIES = [
  'All',
  'Chat',
  'Completion',
  'Code',
  'Image',
  'Audio',
] as const;

export const TEMPLATE_CATEGORIES = [
  'General',
  'Creative Writing',
  'Code Generation',
  'Analysis',
  'Translation',
  'Custom',
] as const;

export const EXPORT_FORMATS = [
  { value: 'json', label: 'JSON', extension: '.json' },
  { value: 'markdown', label: 'Markdown', extension: '.md' },
  { value: 'txt', label: 'Plain Text', extension: '.txt' },
  { value: 'csv', label: 'CSV', extension: '.csv' },
] as const;