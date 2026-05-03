import { useState } from 'react';
import { BaseNode, NodeField, Position } from './base';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      title="Output"
      badge="Sink"
      accent="output"
      handles={[
        { type: 'target', position: Position.Left, handleId: 'value' },
      ]}
    >
      <NodeField label="Name">
        <input type="text" value={currName} onChange={(e) => setCurrName(e.target.value)} />
      </NodeField>
      <NodeField label="Type">
        <select value={outputType} onChange={(e) => setOutputType(e.target.value)}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
      </NodeField>
    </BaseNode>
  );
};
