import React from 'react';
import type { Banner } from '@/types/index';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface HeroSectionProps {
  banners: Banner[];
  onBannerClick?: (banner: Banner) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ banners, onBannerClick }) => {
  if (!banners || banners.length === 0) {
    return (
      <div className="w-full h-96 bg-gradient-to-r from-primary-400 to-primary-600 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="font-hebrew text-4xl md:text-5xl font-bold mb-4">
            Bienvenido a MinianOrt
          </h1>
          <p className="text-lg opacity-90">
            Tu comunidad, conectada
          </p>
        </div>
      </div>
    );
  }

  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      autoplay={{ delay: 5000 }}
      navigation
      pagination={{ clickable: true }}
      className="w-full h-96"
    >
      {banners.map((banner) => (
        <SwiperSlide key={banner.id}>
          <div
            className="w-full h-full bg-cover bg-center cursor-pointer"
            style={{ backgroundImage: `url(${banner.imageUrl})` }}
            onClick={() => onBannerClick?.(banner)}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-8">
              <h2 className="text-white font-hebrew text-2xl md:text-4xl font-bold mb-2">
                {banner.title}
              </h2>
              {banner.description && (
                <p className="text-white text-sm md:text-base opacity-90">
                  {banner.description}
                </p>
              )}
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HeroSection;
