import { useEffect, useRef } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { useStore } from '../store.js';
import { BaseNode } from './baseNode.jsx';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();
  const textareaRef = useRef(null);

  const text = data.text ?? '{{input}}';

  const handleChange = (e) => {
    const value = e.target.value;
    updateNodeField(id, 'text', value);

    // Auto-resize
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  // Extract {{variables}}
  const vars = [...text.matchAll(/\{\{\s*([a-zA-Z_$][\w$]*)\s*\}\}/g)].map(
    (m) => m[1]
  );
  const uniqueVars = [...new Set(vars)];

  const handles = [
    ...uniqueVars.map((v) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-${v}`,
    })),
    { type: 'source', position: Position.Right, id: `${id}-output` },
  ];

  useEffect(() => {
    updateNodeInternals(id);
  }, [uniqueVars.length, id, updateNodeInternals]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, []);

  return (
    <BaseNode title="Text" handles={handles}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleChange}
        className="w-full resize-none rounded border border-gray-300 px-3 py-2 nodrag"
        rows={1}
      />
    </BaseNode>
  );
};