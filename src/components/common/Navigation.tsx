import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuthStore, useAppStore } from '@/context/store';
import clsx from 'clsx';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, logout } = useAuthStore();
  const { darkMode, toggleDarkMode } = useAppStore();
  const location = useLocation();

  const navItems = [
    { label: 'Inicio', href: '/' },
    { label: 'Calendario', href: '/calendar' },
    { label: 'Noticias', href: '/news' },
    { label: 'Galería', href: '/gallery' },
    { label: 'Contacto', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md">
      <div className="container-main">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/MinianOrt.jpg"
              alt="MinianOrt Logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="font-hebrew font-bold text-lg hidden sm:inline">MinianOrt</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={clsx(
                  'transition-colors duration-200',
                  isActive(item.href)
                    ? 'text-primary-600 font-medium'
                    : 'text-gray-700 dark:text-gray-300 hover:text-primary-600'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-4">
            {/* Dark mode toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Admin login */}
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="btn-primary text-sm"
              >
                Salir
              </button>
            ) : (
              <Link to="/admin/login" className="btn-primary text-sm">
                Admin
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
              aria-label="Toggle menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200 dark:border-gray-700">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  'block px-4 py-2 transition-colors duration-200',
                  isActive(item.href)
                    ? 'text-primary-600 font-medium bg-gray-50 dark:bg-gray-800'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
