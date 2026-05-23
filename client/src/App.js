import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.css';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import ScrollToTop from './components/ScrollToTop';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';

import Home from './pages/Home';
import AdminPage from './pages/AdminPage';
import AdminLogin from './pages/AdminLogin';
import NotFound from './pages/NotFound';

import { AuthProvider, useAuth } from './context/AuthContext';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="page-loader"><div className="loader-text">Verifying...</div></div>;
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function AppInner() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(t);
  }, []);

  if (!loaded) return <PageLoader />;

  return (
    <Router>
      <ScrollToTop />
      <CustomCursor />
      <ThemeToggle />
      <div className="noise-overlay" />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
        {/* All other routes go through main layout */}
        <Route path="/*" element={
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              {/* Nested project routes */}
              <Route path="/projects/other/images" element={<Home scrollTo="projects" tab="other-images" />} />
              <Route path="/projects/other/videos" element={<Home scrollTo="projects" tab="other-videos" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <Footer />
          </>
        } />
      </Routes>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}

export default App;
