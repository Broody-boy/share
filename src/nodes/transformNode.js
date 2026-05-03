import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const TransformNode = ({ id, data }) => {
  const [mode, setMode] = useState(data?.transformMode || 'uppercase');

  return (
    <BaseNode
      id={id}
      title="Transform"
      badge="String"
      accent="transform"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'in' },
        { type: 'source', position: Position.Right, handleId: 'out' },
      ]}
    >
      <NodeField label="Operation">
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="trim">Trim whitespace</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
