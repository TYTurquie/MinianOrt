import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuthStore, useContentStore } from '@/context/store';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';

const AdminDashboardPage: React.FC = () => {
  const { isAuthenticated, admin, logout } = useAuthStore();
  const { banners, news, reels, calendarEvents, loadBanners, loadNews, loadReels, loadCalendarEvents } = useContentStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadBanners();
    loadNews();
    loadReels();
    loadCalendarEvents();
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" />;
  }

  const stats = [
    { label: 'Banners', value: banners.length, path: '/admin/banners' },
    { label: 'Noticias', value: news.length, path: '/admin/news' },
    { label: 'Videos', value: reels.length, path: '/admin/reels' },
    { label: 'Eventos', value: calendarEvents.length, path: '/admin/config' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 bg-gray-50 dark:bg-gray-900 py-12">
        <div className="container-main">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="font-hebrew text-4xl font-bold">
              Panel de Control
            </h1>
            <button
              onClick={logout}
              className="btn-secondary"
            >
              Cerrar sesión
            </button>
          </div>

          {/* Welcome */}
          <div className="card mb-8 bg-gradient-to-r from-primary-100 to-primary-50 dark:from-primary-900 dark:to-primary-800">
            <p className="text-lg">
              Bienvenido, <span className="font-bold">{admin?.username}</span>
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Gestiona el contenido de la plataforma desde aquí
            </p>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <button
                key={stat.path}
                onClick={() => navigate(stat.path)}
                className="card text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-700 dark:text-gray-300">{stat.label}</div>
              </button>
            ))}
          </div>

          {/* Quick actions */}
          <div className="card">
            <h2 className="font-hebrew text-2xl font-bold mb-6">Acciones rápidas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/admin/banners/new')}
                className="btn-primary text-center"
              >
                + Nuevo Banner
              </button>
              <button
                onClick={() => navigate('/admin/news/new')}
                className="btn-primary text-center"
              >
                + Nueva Noticia
              </button>
              <button
                onClick={() => navigate('/admin/reels/new')}
                className="btn-primary text-center"
              >
                + Nuevo Video
              </button>
              <button
                onClick={() => navigate('/admin/config')}
                className="btn-secondary text-center"
              >
                ⚙️ Configuración
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboardPage;
