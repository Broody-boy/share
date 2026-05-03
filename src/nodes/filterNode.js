import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const FilterNode = ({ id, data }) => {
  const [keyword, setKeyword] = useState(data?.filterKeyword || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      badge="Gate"
      accent="filter"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'in' },
        { type: 'source', position: Position.Right, handleId: 'pass' },
      ]}
    >
      <NodeField label="Contains">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="keyword"
        />
      </NodeField>
    </BaseNode>
  );
};
