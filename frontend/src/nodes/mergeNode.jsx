import { BaseNode } from "./baseNode";

export const MergeNode = ({ id, data }) => {
  return (
    <BaseNode
      title="Merge"
      targetHandles={[{ id: `${id}-input1` }, { id: `${id}-input2` }]}
      sourceHandles={[{ id: `${id}-output` }]}
      color="bg-pink-600"
    >
      <span className="text-sm">Merges two inputs.</span>
    </BaseNode>
  );
};
