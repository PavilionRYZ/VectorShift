export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    const appData = { nodeType: type };
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="bg-indigo-600 text-white px-4 py-3 rounded-lg cursor-grab shadow-md hover:bg-indigo-700 transition"
      onDragStart={onDragStart}
      draggable
    >
      {label}
    </div>
  );
};