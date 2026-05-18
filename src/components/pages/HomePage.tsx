import React, { useEffect } from 'react';
import { useContentStore, useAppStore } from '@/context/store';
import Navigation from '@/components/common/Navigation';
import Footer from '@/components/common/Footer';
import HeroSection from '@/components/common/HeroSection';
import NewsGrid from '@/components/common/NewsGrid';
import ReelGrid from '@/components/common/ReelGrid';
import Calendar from '@/components/common/Calendar';

const HomePage: React.FC = () => {
  const { banners, news, reels, calendarEvents, loadBanners, loadNews, loadReels, loadCalendarEvents } = useContentStore();
  const { settings } = useAppStore();

  useEffect(() => {
    loadBanners();
    loadNews();
    loadReels();
    loadCalendarEvents();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <HeroSection banners={banners} />

      {/* Main content */}
      <main className="flex-1">
        {/* About Section */}
        <section className="py-16 bg-beige-50 dark:bg-gray-800">
          <div className="container-main">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-hebrew text-3xl md:text-4xl font-bold mb-6">
                  Bienvenido al Minian de Ort
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                  Somos una comunidad vibrante dedicada a preservar y celebrar nuestras tradiciones.
                  Nuestro Minian (grupo de oración) es un espacio de encuentro, aprendizaje y
                  espiritualidad.
                </p>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  Únete a nosotros en celebraciones, eventos comunitarios y experiencias que
                  trascienden lo ordinario.
                </p>
              </div>
              <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1504345604930-462320291986?w=600&h=400&fit=crop"
                  alt="Comunidad"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Featured News */}
        {settings?.showNews && news.length > 0 && (
          <section className="py-16">
            <div className="container-main">
              <h2 className="font-hebrew text-3xl md:text-4xl font-bold mb-12 text-center">
                Últimas Noticias
              </h2>
              <NewsGrid news={news} featured limit={3} />
              <div className="text-center mt-8">
                <a href="/news" className="btn-primary">
                  Ver todas las noticias
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Calendar */}
        {settings?.showCalendar && calendarEvents.length > 0 && (
          <section className="py-16 bg-gray-50 dark:bg-gray-800">
            <div className="container-main">
              <h2 className="font-hebrew text-3xl md:text-4xl font-bold mb-12 text-center">
                Calendario Hebreo
              </h2>
              <div className="max-w-4xl mx-auto">
                <Calendar events={calendarEvents} />
              </div>
            </div>
          </section>
        )}

        {/* Featured Reels */}
        {settings?.showReels && reels.length > 0 && (
          <section className="py-16">
            <div className="container-main">
              <h2 className="font-hebrew text-3xl md:text-4xl font-bold mb-12 text-center">
                Videos Destacados
              </h2>
              <ReelGrid reels={reels} featured limit={3} />
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-700 text-white">
          <div className="container-main text-center">
            <h2 className="font-hebrew text-3xl md:text-4xl font-bold mb-6">
              ¿Quieres ser parte de nuestra comunidad?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Únete a nosotros para momentos de espiritualidad, aprendizaje y comunidad.
            </p>
            <button className="bg-white text-primary-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Contacta con nosotros
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
