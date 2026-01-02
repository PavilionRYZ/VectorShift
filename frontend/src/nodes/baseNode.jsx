import { Handle, Position } from 'reactflow';

export const BaseNode = ({ title, children, handles = [] }) => {
  const leftHandles = handles.filter(h => h.position === Position.Left);
  const rightHandles = handles.filter(h => h.position === Position.Right);

  const positionHandle = (list, index) =>
    list.length > 1 ? { top: `${((index + 1) / (list.length + 1)) * 100}%` } : {};

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 min-w-64">
      <div className="font-semibold text-gray-800 text-lg mb-4 border-b border-gray-200 pb-2">
        {title}
      </div>
      <div className="space-y-4">{children}</div>

      {leftHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ ...positionHandle(leftHandles, i), background: '#a78bfa' }}
        />
      ))}

      {rightHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ ...positionHandle(rightHandles, i), background: '#a78bfa' }}
        />
      ))}
    </div>
  );
};