import React from 'react';
import type { News } from '@/types/index';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface NewsGridProps {
  news: News[];
  featured?: boolean;
  limit?: number;
}

const NewsGrid: React.FC<NewsGridProps> = ({ news, featured, limit = 6 }) => {
  const displayedNews = featured 
    ? news.filter(n => n.featured).slice(0, limit)
    : news.slice(0, limit);

  if (displayedNews.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No hay noticias disponibles.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayedNews.map((item) => (
        <Link
          key={item.id}
          to={`/news/${item.id}`}
          className="card hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
        >
          {/* Image */}
          {item.imageUrl && (
            <div className="relative h-48 overflow-hidden bg-gray-200">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>
          )}

          {/* Content */}
          <div className="flex-1 flex flex-col p-4">
            <h3 className="font-hebrew font-bold text-lg mb-2 line-clamp-2">
              {item.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-1">
              {item.content}
            </p>

            {/* Footer */}
            <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-500 pt-2 border-t border-gray-200 dark:border-gray-700">
              <span>{item.author || 'MinianOrt'}</span>
              <span>
                {format(new Date(item.publishedAt || item.createdAt), 'd MMM yyyy', { locale: es })}
              </span>
            </div>

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {item.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-100 px-2 py-1 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default NewsGrid;
