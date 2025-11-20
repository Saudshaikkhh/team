import './App.css';
import Table from './components/Table';
import Prices from './components/Prices';

function App() {
  return (
    <main className="min-h-screen bg-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-10 sm:px-6 lg:px-8">
        <Table />
        <Prices />
      </div>
    </main>
  );
}

export default App;
