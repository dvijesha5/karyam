import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import BoardView from './pages/BoardView';
import Landing from './pages/Landing';
import ToolLanding from './pages/ToolLanding';
import Teams from './pages/Teams';
import Activity from './pages/Activity';
import Settings from './pages/Settings';
import Navbar from './components/Navbar';
import DashboardLayout from './layouts/DashboardLayout';

const PublicLayout = ({ children }) => (
  <div className="min-h-screen bg-background flex flex-col font-sans">
    <Navbar />
    <main className="flex-1 flex flex-col">
      {children}
    </main>
  </div>
);

const HomeOrDashboard = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="h-screen w-full flex items-center justify-center">Loading...</div>;
  return user ? <Navigate to="/dashboard" /> : <PublicLayout><Landing /></PublicLayout>;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<PublicLayout><Login /></PublicLayout>} />
        <Route path="/signup" element={<PublicLayout><Signup /></PublicLayout>} />
        <Route path="/tools/:toolId" element={<PublicLayout><ToolLanding /></PublicLayout>} />
        <Route path="/" element={<HomeOrDashboard />} />

        {/* Authenticated Application Logic via Nested Layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/boards" element={<Dashboard />} /> {/* Using Dashboard as the core Boards UI */}
          <Route path="/teams" element={<Teams />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/board/:id" element={<BoardView />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
