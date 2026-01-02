import { DraggableNode } from './draggableNode.jsx';

export const PipelineToolbar = () => {
  return (
    <div className="bg-white border-b border-gray-200 p-4">
      <div className="flex flex-wrap gap-3">
        <DraggableNode type="input" label="Input" />
        <DraggableNode type="llm" label="LLM" />
        <DraggableNode type="output" label="Output" />
        <DraggableNode type="text" label="Text" />
        <DraggableNode type="math" label="Math" />
        <DraggableNode type="condition" label="Condition" />
        <DraggableNode type="join" label="Join" />
        <DraggableNode type="split" label="Split" />
        <DraggableNode type="delay" label="Delay" />
      </div>
    </div>
  );
};