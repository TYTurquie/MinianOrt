import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAppStore, useAuthStore } from '@/context/store';
import Layout from '@/components/common/Layout';
import HomePage from '@/components/pages/HomePage';
import AdminLoginPage from '@/components/pages/AdminLoginPage';
import AdminDashboardPage from '@/components/pages/AdminDashboardPage';

const App: React.FC = () => {
  const { loadSettings } = useAppStore();
  const { checkAuth } = useAuthStore();

  useEffect(() => {
    // Initialize auth and settings
    checkAuth();
    loadSettings();

    // Register PWA service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(err => 
        console.log('SW registration failed:', err)
      );
    }
  }, []);

  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<HomePage />} />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />

          {/* Catch all - TODO: Add 404 page */}
          <Route path="*" element={<div className="min-h-screen flex items-center justify-center">Page not found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
