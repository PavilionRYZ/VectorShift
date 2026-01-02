// src/submit.jsx
import { useStore } from './store.js';

export const SubmitButton = () => {
  // Separate selectors – no new objects created
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error('Network response was not ok');

      const data = await res.json();

      alert(
        `Pipeline Analysis\n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
      );
    } catch (err) {
      alert('Error submitting pipeline: ' + (err.message || 'Unknown error'));
    }
  };

  return (
    <div className="p-4 bg-white border-t border-gray-200 flex justify-center">
      <button
        onClick={handleSubmit}
        className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-lg shadow transition"
      >
        Submit Pipeline
      </button>
    </div>
  );
};