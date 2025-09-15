import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Slider } from './slider';

const meta: Meta<typeof Slider> = {
  title: 'UI/Slider',
  component: Slider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState([50]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex justify-between">
          <span>Value:</span>
          <span>{value[0]}</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          min={0}
          step={1}
        />
      </div>
    );
  },
};

export const Temperature: Story = {
  render: () => {
    const [value, setValue] = useState([0.7]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex justify-between">
          <span>Temperature:</span>
          <span>{value[0]}</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={2}
          min={0}
          step={0.1}
        />
        <p className="text-sm text-muted-foreground">
          Controls randomness. Lower values make responses more focused and deterministic.
        </p>
      </div>
    );
  },
};

export const MaxTokens: Story = {
  render: () => {
    const [value, setValue] = useState([2048]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex justify-between">
          <span>Max Tokens:</span>
          <span>{value[0]}</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={8192}
          min={1}
          step={1}
        />
        <p className="text-sm text-muted-foreground">
          Maximum number of tokens to generate in the response.
        </p>
      </div>
    );
  },
};

export const MultipleValues: Story = {
  render: () => {
    const [value, setValue] = useState([25, 75]);
    return (
      <div className="w-80 space-y-4">
        <div className="flex justify-between">
          <span>Range:</span>
          <span>{value[0]} - {value[1]}</span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          max={100}
          min={0}
          step={1}
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  args: {
    value: [50],
    max: 100,
    min: 0,
    step: 1,
    disabled: true,
  },
};