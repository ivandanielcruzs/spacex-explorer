import { BrowserRouter, Routes, Route } from "react-router-dom";
import LaunchList from "./components/LaunchList";
import LaunchDetail from './components/LaunchDetail';

function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-100 text-gray-800 font-sans min-h-screen">
        <h1 className="text-3xl font-bold text-center py-6">🚀🟠🪐 SpaceX Explorer</h1>
        <Routes>
          <Route path="/" element={<LaunchList />} />
          <Route path="/launch/:id" element={<LaunchDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App
