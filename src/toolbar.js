import { DraggableNode } from './draggableNode';
import { PIPELINE_NODE_REGISTRY } from './nodes/registry';

export const PipelineToolbar = () => {
  return (
    <section className="toolbar">
      <div className="toolbar__top">
        <h1>Pipeline Builder</h1>
        <p>Drag nodes into the canvas to build a workflow.</p>
      </div>
      <div className="toolbar__nodes">
        {PIPELINE_NODE_REGISTRY.map(({ type, label }) => (
          <DraggableNode key={type} type={type} label={label} />
        ))}
      </div>
    </section>
  );
};
