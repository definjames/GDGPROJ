import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Volunteers from './pages/Volunteers';
import Tasks from './pages/Tasks';
import NeedsAnalysis from './pages/NeedsAnalysis';

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      {!isLanding && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      <main className={isLanding ? '' : 'pt-16 lg:pl-64'}>
        {isLanding ? (
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>
        ) : (
          <div className="p-6 lg:p-8 max-w-[1400px] mx-auto">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/volunteers" element={<Volunteers />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/needs" element={<NeedsAnalysis />} />
            </Routes>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
