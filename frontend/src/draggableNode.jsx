export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event) => {
    const appData = { nodeType: type };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="group relative bg-gradient-to-br from-gray-900 to-gray-800 text-gray-100 px-4 py-3 rounded-xl cursor-grab border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:-translate-y-0.5"
      onDragStart={onDragStart}
      draggable
    >
      <div className="flex items-center gap-2">
        <span className="text-purple-400 group-hover:text-purple-300 transition-colors">
          {icon}
        </span>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/5 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
    </div>
  );
};
