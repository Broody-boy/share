import { BaseNode, Position } from './base';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      id={id}
      title="Merge"
      badge="2 to 1"
      accent="merge"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          handleId: 'a',
          style: { top: `${100 / 3}%` },
        },
        {
          type: 'target',
          position: Position.Left,
          handleId: 'b',
          style: { top: `${200 / 3}%` },
        },
        { type: 'source', position: Position.Right, handleId: 'out' },
      ]}
    >
      <p className="flow-node__hint">Joins two branches into one stream.</p>
    </BaseNode>
  );
};
