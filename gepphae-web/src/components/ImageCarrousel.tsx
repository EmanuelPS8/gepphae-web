import {
    useCallback,
    useEffect,
    useMemo,
    useState,
    type FC,
} from "react";

export type CarouselImage = {
  id: string;
  src: string;
  alt: string;
  caption?: string;
};

interface ImageCarouselProps {
  images: CarouselImage[];
  autoPlay?: boolean;
  autoPlayIntervalMs?: number;
  showIndicators?: boolean;
  showControls?: boolean;
  className?: string; // classes extras do container
}

const DEFAULT_AUTOPLAY_INTERVAL_MS = 5000;

const getNextIndex = (currentIndex: number, lastIndex: number): number =>
  currentIndex === lastIndex ? 0 : currentIndex + 1;

const getPreviousIndex = (currentIndex: number, lastIndex: number): number =>
  currentIndex === 0 ? lastIndex : currentIndex - 1;

export const ImageCarousel: FC<ImageCarouselProps> = ({
  images,
  autoPlay = true,
  autoPlayIntervalMs = DEFAULT_AUTOPLAY_INTERVAL_MS,
  showIndicators = true,
  showControls = true,
  className = "",
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const lastIndex = useMemo(
    () => Math.max(0, images.length - 1),
    [images.length]
  );

  const hasImages = images.length > 0;

  const goToNext = useCallback(() => {
    if (!hasImages) return;
    setActiveIndex((currentIndex) => getNextIndex(currentIndex, lastIndex));
  }, [hasImages, lastIndex]);

  const goToPrevious = useCallback(() => {
    if (!hasImages) return;
    setActiveIndex((currentIndex) => getPreviousIndex(currentIndex, lastIndex));
  }, [hasImages, lastIndex]);

  const goToIndex = useCallback(
    (index: number) => {
      if (!hasImages) return;
      if (index < 0 || index > lastIndex) return;
      setActiveIndex(index);
    },
    [hasImages, lastIndex]
  );

  useEffect(() => {
    if (!autoPlay || !hasImages) return;

    const intervalId = window.setInterval(goToNext, autoPlayIntervalMs);

    return () => window.clearInterval(intervalId);
  }, [autoPlay, autoPlayIntervalMs, goToNext, hasImages]);

  if (!hasImages) {
    return (
      <div
        className={`flex items-center justify-center rounded-md border border-dashed border-gray-300 bg-gray-50 p-6 text-sm text-gray-500 ${className}`}
      >
        No images available.
      </div>
    );
  }

  const activeImage = images[activeIndex];

  return (
    <section
      className={`relative w-full ${className}`}
      aria-roledescription="carousel"
      aria-label="Image carousel"
    >
      {/* Wrapper com proporção e sombra */}
      <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-black/5 shadow-sm">
        {/* Imagem ativa */}
        <img
          src={activeImage.src}
          alt={activeImage.alt}
          className="h-64 w-full object-cover sm:h-80 md:h-96 transition-opacity duration-300"
        />

        {/* Faixa de legenda */}
        {activeImage.caption && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-4 py-2 text-sm text-gray-100">
            {activeImage.caption}
          </div>
        )}

        {/* Controles (setas) */}
        {showControls && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white/70"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-white/70"
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* Indicadores (bolinhas) */}
      {showIndicators && (
        <div className="mt-3 flex items-center justify-center gap-2">
          {images.map((image, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={image.id}
                type="button"
                onClick={() => goToIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={isActive}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  isActive
                    ? "scale-110 bg-gray-900"
                    : "bg-gray-400/60 hover:bg-gray-600"
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};
