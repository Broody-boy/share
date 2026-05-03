import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const RouterNode = ({ id, data }) => {
  const [mode, setMode] = useState(data?.routeMode || 'roundRobin');

  return (
    <BaseNode
      id={id}
      title="Router"
      badge="1 to 2"
      accent="router"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'in' },
        {
          type: 'source',
          position: Position.Right,
          handleId: 'routeA',
          style: { top: `${100 / 3}%` },
        },
        {
          type: 'source',
          position: Position.Right,
          handleId: 'routeB',
          style: { top: `${200 / 3}%` },
        },
      ]}
    >
      <NodeField label="Strategy">
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="roundRobin">Round robin</option>
          <option value="broadcast">Broadcast</option>
          <option value="first">First only</option>
        </select>
      </NodeField>
    </BaseNode>
  );
};
