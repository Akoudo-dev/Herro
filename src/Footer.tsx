
import Foter from './components/Foter';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Main content area */}
      {/* <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Zoom Footer Recreation
          </h1>
          <p className="text-gray-600 mb-8">
            Built with React 19 and Tailwind CSS 4
          </p>
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
            <p className="text-sm text-gray-500">
              Scroll down to see the footer implementation
            </p>
          </div>
        </div>
      </main> */}
      
      {/* Footer */}
      <Foter />
    </div>
  );
}

export default App;