import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || '+');
  const updateNodeField = useStore((state) => state.updateNodeField);

  const handleOperationChange = (e) => {
    const value = e.target.value;
    setOperation(value);
    updateNodeField(id, 'operation', value);
  };

  const handles = [
    { type: 'target', position: Position.Left, id: `${id}-num1` },
    { type: 'target', position: Position.Left, id: `${id}-num2` },
    { type: 'source', position: Position.Right, id: `${id}-result` },
  ];

  return (
    <BaseNode id={id} title="Math" handles={handles}>
      <label className="block">
        Operation:
        <select
          value={operation}
          onChange={handleOperationChange}
          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-1"
        >
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
      </label>
    </BaseNode>
  );
};