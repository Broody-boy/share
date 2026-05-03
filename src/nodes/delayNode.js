import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const DelayNode = ({ id, data }) => {
  const [ms, setMs] = useState(data?.delayMs ?? 250);

  return (
    <BaseNode
      id={id}
      title="Delay"
      badge="Timing"
      accent="delay"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'in' },
        { type: 'source', position: Position.Right, handleId: 'out' },
      ]}
    >
      <NodeField label="Delay (ms)">
        <input
          type="number"
          min={0}
          step={50}
          value={ms}
          onChange={(e) => setMs(Number(e.target.value))}
        />
      </NodeField>
    </BaseNode>
  );
};
