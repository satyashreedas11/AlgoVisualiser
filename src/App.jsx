import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Home } from './pages/Home';
import { VisualizerPage } from './pages/VisualizerPage';

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-prime-500/30">
      <Navbar />
      
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/visualizer/:id" element={<VisualizerPage />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
