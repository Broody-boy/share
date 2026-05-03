import { InputNode } from './inputNode';
import { LLMNode } from './llmNode';
import { OutputNode } from './outputNode';
import { TextNode } from './textNode';
import { DelayNode } from './delayNode';
import { FilterNode } from './filterNode';
import { MergeNode } from './mergeNode';
import { RouterNode } from './routerNode';
import { TransformNode } from './transformNode';

export const PIPELINE_NODE_REGISTRY = [
  { type: 'customInput', label: 'Input', Component: InputNode },
  { type: 'llm', label: 'LLM', Component: LLMNode },
  { type: 'customOutput', label: 'Output', Component: OutputNode },
  { type: 'text', label: 'Text', Component: TextNode },
  { type: 'delay', label: 'Delay', Component: DelayNode },
  { type: 'filter', label: 'Filter', Component: FilterNode },
  { type: 'merge', label: 'Merge', Component: MergeNode },
  { type: 'router', label: 'Router', Component: RouterNode },
  { type: 'transform', label: 'Transform', Component: TransformNode },
];

export const pipelineNodeTypes = Object.fromEntries(
  PIPELINE_NODE_REGISTRY.map(({ type, Component }) => [type, Component])
);
