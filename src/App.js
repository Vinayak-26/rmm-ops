import SideBar from './components/side-bar/Sidebar';
import './App.css';

function App() {
  return (
    <div className="App">
      <main className="flex-1 overflow-auto bg-gray-950">
      <SideBar />
        {/* Main content goes here */}
      </main>
    </div>
  );
}

export default App;
