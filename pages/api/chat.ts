import { NextApiRequest, NextApiResponse } from 'next';
import { ChatMessage, ChatParameters } from '@/lib/types';

interface ChatRequest {
  messages: ChatMessage[];
  model: string;
  parameters: ChatParameters;
}

interface ChatResponse {
  response: string;
  tokens: number;
  model: string;
  finishReason: 'stop' | 'length' | 'content_filter';
}

const generateMockResponse = (messages: ChatMessage[], model: string, parameters: ChatParameters): ChatResponse => {
  const lastMessage = messages[messages.length - 1];
  
  // Mock responses based on content
  let response = '';
  
  if (lastMessage.content.toLowerCase().includes('hello') || lastMessage.content.toLowerCase().includes('hi')) {
    response = "Hello! I'm your AI assistant. I'm here to help you with a wide variety of tasks including writing, analysis, coding, problem-solving, and creative projects. What would you like to work on today?";
  } else if (lastMessage.content.toLowerCase().includes('code') || lastMessage.content.toLowerCase().includes('programming')) {
    response = `I'd be happy to help you with coding! Based on your request, here's what I can assist with:

\`\`\`javascript
// Example function
function greetUser(name) {
  return \`Hello, \${name}! Welcome to our application.\`;
}

// Usage
console.log(greetUser('Developer'));
\`\`\`

Would you like me to help with a specific programming language, debug some code, or explain a particular concept?`;
  } else if (lastMessage.content.toLowerCase().includes('write') || lastMessage.content.toLowerCase().includes('story')) {
    response = `I'd love to help you with creative writing! Whether you're looking to craft a short story, develop characters, or work on dialogue, I can assist with:

• **Character Development**: Creating compelling, multi-dimensional characters
• **Plot Structure**: Building engaging narratives with proper pacing
• **Dialogue**: Writing natural, character-driven conversations  
• **Setting & Worldbuilding**: Crafting immersive environments
• **Style & Tone**: Matching your desired voice and mood

What kind of writing project are you working on? Share some details about your story idea, genre preferences, or any specific elements you'd like to focus on.`;
  } else {
    // Generic helpful response
    const responses = [
      `I understand you're asking about "${lastMessage.content.slice(0, 50)}...". Let me provide a comprehensive response that addresses your question while considering the context of our conversation.`,
      
      `That's an interesting question! Based on what you've shared, I can offer several perspectives and actionable insights that might be helpful for your situation.`,
      
      `I appreciate you bringing this up. This is a topic that has multiple dimensions worth exploring, and I'll do my best to provide a thorough and useful response.`,
    ];
    
    response = responses[Math.floor(Math.random() * responses.length)] + 
      "\n\nTo give you the most relevant and helpful information, could you provide a bit more context about what specific aspect you're most interested in? This will help me tailor my response to your exact needs.";
  }

  // Adjust response length based on max tokens
  const maxLength = Math.min(parameters.maxTokens * 4, response.length); // Rough token to char conversion
  if (response.length > maxLength) {
    response = response.slice(0, maxLength) + "...";
  }

  // Simulate token usage (roughly 1 token = 4 characters)
  const tokens = Math.floor(response.length / 4);

  return {
    response,
    tokens,
    model,
    finishReason: 'stop',
  };
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ChatResponse | { error: string }>
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages, model, parameters }: ChatRequest = req.body;

  if (!messages || !model || !parameters) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Simulate processing time
  const processingTime = Math.random() * 2000 + 1000; // 1-3 seconds

  setTimeout(() => {
    try {
      const response = generateMockResponse(messages, model, parameters);
      res.status(200).json(response);
    } catch (error) {
      res.status(500).json({ error: 'Internal server error' });
    }
  }, processingTime);
}