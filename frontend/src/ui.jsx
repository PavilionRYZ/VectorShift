// src/ui.jsx
import { useCallback, useRef } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  ReactFlowProvider,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { useStore } from './store.js';

import { InputNode } from './nodes/inputNode.jsx';
import { LLMNode } from './nodes/llmNode.jsx';
import { OutputNode } from './nodes/outputNode.jsx';
import { TextNode } from './nodes/textNode.jsx';
import { MathNode } from './nodes/mathNode.jsx';
import { ConditionNode } from './nodes/conditionNode.jsx';
import { JoinNode } from './nodes/joinNode.jsx';
import { SplitNode } from './nodes/splitNode.jsx';
import { DelayNode } from './nodes/delayNode.jsx';

const nodeTypes = {
  input: InputNode,
  llm: LLMNode,
  output: OutputNode,
  text: TextNode,
  math: MathNode,
  condition: ConditionNode,
  join: JoinNode,
  split: SplitNode,
  delay: DelayNode,
};

function Flow() {
  const reactFlowWrapper = useRef(null);

  // Use individual hooks to avoid shallow comparison issues with functions
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const data = event.dataTransfer.getData('application/reactflow');
      if (!data) return;

      const { nodeType } = JSON.parse(data);
      if (!nodeType) return;

      const bounds = reactFlowWrapper.current.getBoundingClientRect();

      const position = {
        x: event.clientX - bounds.left - 100,
        y: event.clientY - bounds.top - 50,
      };

      const newNode = {
        id: getNodeID(nodeType),
        type: nodeType,
        position,
        data: {},
      };

      addNode(newNode);
    },
    [getNodeID, addNode]
  );

  return (
    <div ref={reactFlowWrapper} className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
      >
        <Background color="#e2e8f0" gap={16} />
        <Controls />
        <MiniMap pannable zoomable />
      </ReactFlow>
    </div>
  );
}

export const PipelineUI = () => {
  return (
    <div className="flex-1 bg-gray-100">
      <ReactFlowProvider>
        <Flow />
      </ReactFlowProvider>
    </div>
  );
};