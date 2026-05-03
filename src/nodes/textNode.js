import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  return (
    <BaseNode
      id={id}
      title="Text"
      badge="Template"
      accent="text"
      handles={[
        { type: 'source', position: Position.Right, handleId: 'output' },
      ]}
    >
      <NodeField label="Text">
        <input type="text" value={currText} onChange={(e) => setCurrText(e.target.value)} />
      </NodeField>
    </BaseNode>
  );
};
