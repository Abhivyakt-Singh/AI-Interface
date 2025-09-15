import type { Meta, StoryObj } from '@storybook/react';
import { ChatArea } from './ChatArea';
import { AppProvider } from '@/contexts/AppContext';

const meta: Meta<typeof ChatArea> = {
  title: 'Components/ChatArea',
  component: ChatArea,
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'light',
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="h-screen w-full">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Empty chat area when no conversation has started yet.',
      },
    },
  },
};

export const WithMessages: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Chat area with ongoing conversation showing user and AI messages.',
      },
    },
  },
};

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Chat area showing loading state while AI generates response.',
      },
    },
  },
};

export const ErrorState: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Chat area showing error state when message fails to send.',
      },
    },
  },
};