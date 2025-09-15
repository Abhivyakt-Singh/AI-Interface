import { NextApiRequest, NextApiResponse } from 'next';
import { PromptTemplate, APIResponse } from '@/lib/types';

const mockTemplates: PromptTemplate[] = [
  {
    id: 'template_1',
    name: 'Creative Writing Assistant',
    description: 'Help with creative writing and storytelling',
    content: 'You are a creative writing assistant. Help me write a compelling story with rich characters and engaging plot. Please focus on:\n\n1. Character development\n2. Dialogue that feels natural\n3. Descriptive settings\n4. Plot progression\n\nTopic: [Insert your topic here]',
    category: 'Creative Writing',
    tags: ['creative', 'writing', 'story', 'characters'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
    isPublic: true,
  },
  {
    id: 'template_2',
    name: 'Code Review Assistant',
    description: 'Professional code review and optimization suggestions',
    content: 'Please review the following code and provide detailed feedback on:\n\n1. Code quality and readability\n2. Performance optimizations\n3. Security considerations\n4. Best practices\n5. Potential bugs or issues\n\nCode:\n```\n[Paste your code here]\n```',
    category: 'Code Generation',
    tags: ['code', 'review', 'optimization', 'debugging'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
    isPublic: true,
  },
  {
    id: 'template_3',
    name: 'Technical Documentation',
    description: 'Generate comprehensive technical documentation',
    content: 'Create detailed technical documentation for the following system/feature:\n\n## Overview\n[Brief description of what this covers]\n\n## Requirements\n- Functional requirements\n- Non-functional requirements\n- Dependencies\n\n## Architecture\n- System design\n- Component relationships\n- Data flow\n\n## Implementation Details\n[Specific implementation notes]\n\n## Usage Examples\n[Code examples and use cases]\n\nSubject: [Describe what needs documentation]',
    category: 'Analysis',
    tags: ['documentation', 'technical', 'architecture', 'requirements'],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-12'),
    isPublic: true,
  },
  {
    id: 'template_4',
    name: 'Language Translation',
    description: 'Accurate translation with cultural context',
    content: 'Please translate the following text with attention to:\n\n1. Accuracy and natural flow\n2. Cultural context and nuances\n3. Tone and style preservation\n4. Technical terms (if applicable)\n\nSource Language: [Language]\nTarget Language: [Language]\n\nText to translate:\n[Insert text here]\n\nPlease also provide any cultural notes or alternative phrasings if relevant.',
    category: 'Translation',
    tags: ['translation', 'language', 'cultural', 'localization'],
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-08'),
    isPublic: true,
  },
  {
    id: 'template_5',
    name: 'Data Analysis Report',
    description: 'Comprehensive data analysis and insights',
    content: 'Analyze the following dataset and provide a comprehensive report including:\n\n## Executive Summary\n- Key findings\n- Recommendations\n- Impact assessment\n\n## Data Overview\n- Dataset description\n- Data quality assessment\n- Methodology\n\n## Analysis Results\n- Statistical summaries\n- Trends and patterns\n- Correlations and insights\n\n## Visualizations\n- Suggested charts and graphs\n- Key metrics to highlight\n\n## Conclusions & Next Steps\n\nData: [Describe or paste your data here]',
    category: 'Analysis',
    tags: ['data', 'analysis', 'statistics', 'insights', 'reporting'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
    isPublic: true,
  },
];

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<APIResponse<PromptTemplate[]>>
) {
  if (req.method === 'GET') {
    // Simulate network delay
    setTimeout(() => {
      res.status(200).json({
        data: mockTemplates,
        success: true,
        message: 'Templates fetched successfully',
      });
    }, 500);
  } else {
    res.status(405).json({
      data: [],
      success: false,
      error: 'Method not allowed',
    });
  }
}