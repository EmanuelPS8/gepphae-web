// GalleryPage.tsx
import React from 'react';
import { ImageCarousel, type CarouselImage } from './ImageCarrousel';

const images: CarouselImage[] = [
  {
    id: '1',
    src: `/1743806051572.jpeg`,
    alt: 'Landscape with mountains',
    caption: 'Beautiful mountain view',
  },
  {
    id: '2',
    src: `/680756.jpg`,
    alt: 'City skyline at night',
    caption: 'City lights at night',
  },
  {
    id: '3',
    src: `/img3.png`,
    alt: 'Forest with sunlight',
    caption: 'Morning in the forest',
  },
];

export const GalleryPage: React.FC = () => {
  return (
    <main className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-8">
      <h1 className="text-2xl font-semibold text-gray-900">Image Carousel</h1>

      <ImageCarousel images={images} autoPlay autoPlayIntervalMs={4000} showIndicators showControls className="mt-2" />
    </main>
  );
};
