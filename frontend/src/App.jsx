import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default App;