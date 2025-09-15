import { NextApiRequest, NextApiResponse } from 'next';
import { AIModel, APIResponse } from '@/lib/types';

const mockModels: AIModel[] = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    description: 'Most capable model, excellent for complex reasoning and creative tasks',
    provider: 'OpenAI',
    capabilities: ['text', 'reasoning', 'analysis', 'creative'],
    maxTokens: 128000,
    costPer1K: 0.03,
    category: 'chat',
  },
  {
    id: 'gpt-3.5-turbo',
    name: 'GPT-3.5 Turbo',
    description: 'Fast and efficient for most conversational tasks',
    provider: 'OpenAI',
    capabilities: ['text', 'conversation', 'analysis'],
    maxTokens: 16385,
    costPer1K: 0.002,
    category: 'chat',
  },
  {
    id: 'claude-3-opus',
    name: 'Claude 3 Opus',
    description: 'Anthropic\'s most powerful model for complex analysis',
    provider: 'Anthropic',
    capabilities: ['text', 'reasoning', 'analysis', 'writing'],
    maxTokens: 200000,
    costPer1K: 0.015,
    category: 'chat',
  },
  {
    id: 'claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    description: 'Balanced performance for everyday tasks',
    provider: 'Anthropic',
    capabilities: ['text', 'conversation', 'analysis'],
    maxTokens: 200000,
    costPer1K: 0.003,
    category: 'chat',
  },
  {
    id: 'codellama-34b',
    name: 'CodeLlama 34B',
    description: 'Specialized model for code generation and programming tasks',
    provider: 'Meta',
    capabilities: ['code', 'programming', 'debugging'],
    maxTokens: 4096,
    costPer1K: 0.001,
    category: 'code',
  },
  {
    id: 'dall-e-3',
    name: 'DALL-E 3',
    description: 'Advanced image generation from text descriptions',
    provider: 'OpenAI',
    capabilities: ['image-generation', 'creative', 'art'],
    maxTokens: 4000,
    costPer1K: 0.04,
    category: 'image',
  },
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<APIResponse<AIModel[]>>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({
      data: [],
      success: false,
      error: 'Method not allowed',
    });
  }

  // Simulate network delay
  setTimeout(() => {
    res.status(200).json({
      data: mockModels,
      success: true,
      message: 'Models fetched successfully',
    });
  }, 800);
}