import React from 'react';
import type { Reel } from '@/types/index';

interface ReelGridProps {
  reels: Reel[];
  featured?: boolean;
  limit?: number;
}

const ReelGrid: React.FC<ReelGridProps> = ({ reels, featured, limit = 6 }) => {
  const displayedReels = featured
    ? reels.filter(r => r.featured).slice(0, limit)
    : reels.slice(0, limit);

  if (displayedReels.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No hay videos disponibles.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayedReels.map((reel) => (
        <div
          key={reel.id}
          className="card overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300"
        >
          {/* Video container */}
          <div className="relative w-full pt-[56.25%] bg-gray-900">
            {reel.type === 'youtube' ? (
              <iframe
                src={`https://www.youtube.com/embed/${reel.videoUrl.split('v=')[1] || reel.videoUrl}`}
                className="absolute inset-0 w-full h-full"
                allowFullScreen
                loading="lazy"
              />
            ) : (
              <video
                src={reel.videoUrl}
                poster={reel.thumbnailUrl}
                className="absolute inset-0 w-full h-full object-cover"
                controls
              />
            )}
          </div>

          {/* Content */}
          <div className="p-4 flex-1 flex flex-col">
            <h3 className="font-hebrew font-bold text-lg mb-2 line-clamp-2">
              {reel.title}
            </h3>

            {reel.description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 flex-1">
                {reel.description}
              </p>
            )}

            {/* Badge */}
            <div className="mt-3">
              <span className="text-xs bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-100 px-2 py-1 rounded">
                {reel.type === 'youtube' ? 'YouTube' : reel.type === 'uploaded' ? 'Video' : 'Embedded'}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReelGrid;
