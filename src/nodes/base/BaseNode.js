import { Handle, Position } from 'reactflow';

/**
 * Shared shell for pipeline nodes with declarative handles.
 */
export function BaseNode({
  id,
  title,
  badge,
  accent = 'neutral',
  handles = [],
  children,
  style = {},
}) {
  return (
    <div className={`flow-node flow-node--${accent}`} style={style}>
      <div className="flow-node__header">
        <span className="flow-node__title">{title}</span>
        {badge ? <span className="flow-node__badge">{badge}</span> : null}
      </div>
      <div className="flow-node__body">{children}</div>
      {handles.map((handle) => (
        <Handle
          key={`${id}-${handle.handleId}`}
          type={handle.type}
          position={handle.position}
          id={`${id}-${handle.handleId}`}
          className="flow-node__handle"
          style={handle.style}
        />
      ))}
    </div>
  );
}

export { Position };
