'use client';

import React from 'react';
import { Settings, RotateCcw, Info } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { DEFAULT_PARAMETERS, PARAMETER_LIMITS } from '@/lib/constants';

interface ParameterControlProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  description: string;
}

function ParameterControl({ label, value, onChange, min, max, step, description }: ParameterControlProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium flex items-center space-x-1">
          <span>{label}</span>
          <div className="group relative">
            <Info className="w-3 h-3 text-muted-foreground cursor-help" />
            <div className="absolute bottom-full left-0 mb-1 invisible group-hover:visible bg-popover text-popover-foreground text-xs rounded p-2 shadow-lg border max-w-xs z-10">
              {description}
            </div>
          </div>
        </label>
        <span className="text-sm text-muted-foreground font-mono">{value}</span>
      </div>
      <div className="px-1">
        <Slider
          value={[value]}
          onValueChange={(values) => onChange(values[0])}
          min={min}
          max={max}
          step={step}
          className="w-full"
        />
      </div>
    </div>
  );
}

export function ParametersPanel() {
  const { parameters, updateParameters } = useApp();

  const resetToDefaults = () => {
    updateParameters(DEFAULT_PARAMETERS);
  };

  const parameterDescriptions = {
    temperature: "Controls randomness. Lower values make responses more focused and deterministic.",
    maxTokens: "Maximum number of tokens to generate in the response.",
    topP: "Controls diversity via nucleus sampling. Lower values focus on more probable tokens.",
    frequencyPenalty: "Reduces likelihood of repeating the same line verbatim.",
    presencePenalty: "Increases likelihood of talking about new topics."
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Settings className="w-5 h-5" />
          <span>Parameters</span>
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={resetToDefaults}
          className="text-xs"
        >
          <RotateCcw className="w-3 h-3 mr-1" />
          Reset
        </Button>
      </div>

      <div className="space-y-6">
        <ParameterControl
          label="Temperature"
          value={parameters.temperature}
          onChange={(value) => updateParameters({ temperature: value })}
          min={PARAMETER_LIMITS.temperature.min}
          max={PARAMETER_LIMITS.temperature.max}
          step={PARAMETER_LIMITS.temperature.step}
          description={parameterDescriptions.temperature}
        />

        <ParameterControl
          label="Max Tokens"
          value={parameters.maxTokens}
          onChange={(value) => updateParameters({ maxTokens: value })}
          min={PARAMETER_LIMITS.maxTokens.min}
          max={PARAMETER_LIMITS.maxTokens.max}
          step={PARAMETER_LIMITS.maxTokens.step}
          description={parameterDescriptions.maxTokens}
        />

        <ParameterControl
          label="Top P"
          value={parameters.topP}
          onChange={(value) => updateParameters({ topP: value })}
          min={PARAMETER_LIMITS.topP.min}
          max={PARAMETER_LIMITS.topP.max}
          step={PARAMETER_LIMITS.topP.step}
          description={parameterDescriptions.topP}
        />

        <ParameterControl
          label="Frequency Penalty"
          value={parameters.frequencyPenalty}
          onChange={(value) => updateParameters({ frequencyPenalty: value })}
          min={PARAMETER_LIMITS.frequencyPenalty.min}
          max={PARAMETER_LIMITS.frequencyPenalty.max}
          step={PARAMETER_LIMITS.frequencyPenalty.step}
          description={parameterDescriptions.frequencyPenalty}
        />

        <ParameterControl
          label="Presence Penalty"
          value={parameters.presencePenalty}
          onChange={(value) => updateParameters({ presencePenalty: value })}
          min={PARAMETER_LIMITS.presencePenalty.min}
          max={PARAMETER_LIMITS.presencePenalty.max}
          step={PARAMETER_LIMITS.presencePenalty.step}
          description={parameterDescriptions.presencePenalty}
        />
      </div>
    </div>
  );
}