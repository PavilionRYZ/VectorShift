import { DraggableNode } from './draggableNode.jsx';
import {
  LuZap,
  LuBot,
  LuUpload,
  LuFileText,
  LuSigma,
  LuGitBranch,
  LuMerge,
  LuSplit,
  LuTimer
} from 'react-icons/lu';

export const PipelineToolbar = () => {
  return (
    <div className="bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 border-b border-gray-800/50 p-6 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <h2 className="text-gray-100 text-lg font-semibold tracking-tight">
            Pipeline Components
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Drag and drop nodes to build your workflow
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <DraggableNode type="input" label="Input" icon={<LuZap />} />
          <DraggableNode type="llm" label="LLM" icon={<LuBot />} />
          <DraggableNode type="output" label="Output" icon={<LuUpload />} />
          <DraggableNode type="text" label="Text" icon={<LuFileText />} />
          <DraggableNode type="math" label="Math" icon={<LuSigma />} />
          <DraggableNode type="condition" label="Condition" icon={<LuGitBranch />} />
          <DraggableNode type="join" label="Join" icon={<LuMerge />} />
          <DraggableNode type="split" label="Split" icon={<LuSplit />} />
          <DraggableNode type="delay" label="Delay" icon={<LuTimer />} />
        </div>
      </div>
    </div>
  );
};
