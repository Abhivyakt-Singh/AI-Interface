import type { Meta, StoryObj } from '@storybook/react';
import { ModelSelector } from './ModelSelector';
import { AppProvider } from '@/contexts/AppContext';

const meta: Meta<typeof ModelSelector> = {
  title: 'Components/ModelSelector',
  component: ModelSelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <AppProvider>
        <div className="w-96">
          <Story />
        </div>
      </AppProvider>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = {
  parameters: {
    mockData: [
      {
        url: '/api/models',
        method: 'GET',
        status: 200,
        response: { data: [], success: true },
        delay: 2000,
      },
    ],
  },
};

export const WithModels: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Model selector with various AI models loaded and ready for selection.',
      },
    },
  },
};