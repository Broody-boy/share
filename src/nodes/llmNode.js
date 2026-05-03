import { BaseNode, NodeField, Position } from './base';
import { useState } from 'react';

export const LLMNode = ({ id, data }) => {
  const [model, setModel] = useState(data?.model || 'gpt-4o-mini');
  const [temperature, setTemperature] = useState(data?.temperature ?? 0.2);
  return (
    <BaseNode
      id={id}
      title="LLM"
      badge="Reasoning"
      accent="llm"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          handleId: 'system',
          style: { top: `${100 / 3}%` },
        },
        {
          type: 'target',
          position: Position.Left,
          handleId: 'prompt',
          style: { top: `${200 / 3}%` },
        },
        { type: 'source', position: Position.Right, handleId: 'response' },
      ]}
    >
      <NodeField label="Model">
        <select value={model} onChange={(e) => setModel(e.target.value)}>
          <option value="gpt-4o-mini">GPT-4o mini</option>
          <option value="gpt-4.1">GPT-4.1</option>
          <option value="claude-sonnet">Claude Sonnet</option>
        </select>
      </NodeField>
      <NodeField label="Temp">
        <input
          type="number"
          min={0}
          max={2}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
        />
      </NodeField>
    </BaseNode>
  );
};
