import { useStore } from './store.js';
import toast from 'react-hot-toast';
import { FiCheckCircle, FiAlertTriangle } from 'react-icons/fi';

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    const toastId = toast.loading('Analyzing pipeline...');

    try {
      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!res.ok) throw new Error('Network response was not ok');

      const data = await res.json();

      toast.success(
        <div className="flex gap-3 items-start">
          <FiCheckCircle className="text-green-500 mt-1" size={20} />
          <div>
            <p className="font-semibold">Pipeline Analysis</p>
            <p>Nodes: {data.num_nodes}</p>
            <p>Edges: {data.num_edges}</p>
            <p>Is DAG: {data.is_dag ? 'Yes' : 'No'}</p>
          </div>
        </div>,
        { id: toastId }
      );
    } catch (err) {
      toast.error(
        <div className="flex gap-3 items-center">
          <FiAlertTriangle className="text-red-500" size={20} />
          <span>
            Error submitting pipeline: {err.message || 'Unknown error'}
          </span>
        </div>,
        { id: toastId }
      );
    }
  };

  return (
    <div className="p-4 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 border-b border-gray-800/50 backdrop-blur-xl flex justify-center">
      <button
        onClick={handleSubmit}
        className="bg-[#5D00AE] hover:bg-[#4A008C] text-white font-medium py-3 px-8 rounded-lg shadow transition"
      >
        Submit Pipeline
      </button>
    </div>
  );
};
