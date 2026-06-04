'use client';

import Image from 'next/image';
import { Maximize2, X } from 'lucide-react';
import { useEffect, useMemo, useState, type KeyboardEvent, type TouchEvent } from 'react';

type ProductGalleryProps = {
  images: string[];
  alt: string;
  isNew?: boolean;
};

const SWIPE_THRESHOLD_PX = 40;

export function ProductGallery({ images, alt, isNew = false }: ProductGalleryProps) {
  const galleryImages = useMemo(() => images.filter(Boolean), [images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<string[]>([]);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
    setFailedImages([]);
    setIsLightboxOpen(false);
  }, [galleryImages]);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setIsLightboxOpen(false);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isLightboxOpen]);

  const availableImages = galleryImages.filter((image) => !failedImages.includes(image));
  const canNavigate = availableImages.length > 1;
  const safeActiveIndex = availableImages.length > 0 ? Math.min(activeIndex, availableImages.length - 1) : 0;
  const displayedImage = availableImages[safeActiveIndex] ?? null;

  const goToImage = (index: number) => {
    if (availableImages.length === 0) return;
    setActiveIndex(index);
  };

  const goToPrevious = () => {
    if (!canNavigate) return;
    setActiveIndex((current) => (current === 0 ? availableImages.length - 1 : current - 1));
  };

  const goToNext = () => {
    if (!canNavigate) return;
    setActiveIndex((current) => (current + 1) % availableImages.length);
  };

  const handleImageError = (image: string) => {
    setFailedImages((current) => (current.includes(image) ? current : [...current, image]));
    setActiveIndex(0);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (!canNavigate) return;

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrevious();
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    if (!canNavigate) return;
    setTouchStartX(event.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!canNavigate || touchStartX === null) return;

    const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
    const deltaX = touchEndX - touchStartX;
    setTouchStartX(null);

    if (Math.abs(deltaX) < SWIPE_THRESHOLD_PX) return;
    if (deltaX > 0) {
      goToPrevious();
      return;
    }

    goToNext();
  };

  return (
    <section
      aria-label={`Galería de imágenes de ${alt}`}
      className="space-y-4"
      tabIndex={canNavigate ? 0 : undefined}
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-[#14223D] shadow-[0_24px_70px_-42px_rgba(20,34,61,0.75)] md:aspect-[5/6]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {displayedImage ? (
          <Image
            key={displayedImage}
            src={displayedImage}
            alt={`${alt} — foto ${safeActiveIndex + 1}`}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain p-2 opacity-100 transition-opacity duration-300 md:p-3"
            onError={() => handleImageError(displayedImage)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#14223D]" role="img" aria-label={`Imagen pendiente para ${alt}`}>
            <p className="font-editorial text-3xl text-[#F4EEDE]">Próximamente</p>
          </div>
        )}

        {displayedImage ? (
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 rounded-full border border-[#F4EEDE]/25 bg-[#14223D]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#F4EEDE] shadow-lg shadow-black/20 backdrop-blur transition hover:bg-[#1d3158] focus:outline-none focus:ring-2 focus:ring-[#B8924A] focus:ring-offset-2 focus:ring-offset-[#14223D]"
          >
            <Maximize2 size={15} aria-hidden="true" />
            Ver completa
          </button>
        ) : null}

        {isNew ? (
          <span className="absolute left-4 top-4 rounded-full border border-[#14223D]/10 bg-[#F4EEDE]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#14223D] backdrop-blur">
            Nuevo
          </span>
        ) : null}

        {canNavigate ? (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Imagen anterior"
              className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#14223D]/10 bg-[#F4EEDE]/95 text-[#14223D] shadow-lg shadow-black/10 transition hover:bg-[#EDE5D0] hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#B8924A] focus:ring-offset-2 focus:ring-offset-[#F4EEDE]"
            >
              <i className="ti ti-chevron-left text-xl" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Imagen siguiente"
              className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#14223D]/10 bg-[#F4EEDE]/95 text-[#14223D] shadow-lg shadow-black/10 transition hover:bg-[#EDE5D0] hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-[#B8924A] focus:ring-offset-2 focus:ring-offset-[#F4EEDE]"
            >
              <i className="ti ti-chevron-right text-xl" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {canNavigate ? (
        <div className="flex gap-3 overflow-x-auto pb-1" role="list" aria-label="Miniaturas de producto">
          {availableImages.map((image, index) => {
            const isActive = index === safeActiveIndex;

            return (
              <button
                key={`${image}-${index}`}
                type="button"
                onClick={() => goToImage(index)}
                aria-label={`Ir a la imagen ${index + 1}`}
                aria-pressed={isActive}
                className={`relative h-20 w-20 flex-none overflow-hidden rounded-xl border transition focus:outline-none focus:ring-2 focus:ring-[#B8924A] focus:ring-offset-2 focus:ring-offset-[#F4EEDE] ${
                  isActive ? 'border-2 border-[#B8924A]' : 'border-[#14223D]/15 hover:border-[#B8924A]'
                }`}
              >
                <Image
                  src={image}
                  alt={`${alt} — miniatura ${index + 1}`}
                  fill
                  sizes="80px"
                  className="object-contain bg-[#14223D]"
                  loading="lazy"
                  onError={() => handleImageError(image)}
                />
              </button>
            );
          })}
        </div>
      ) : null}

      {isLightboxOpen && displayedImage ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#07101f]/95 p-4 backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen completa de ${alt}`}
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F4EEDE]/25 bg-[#14223D]/80 text-[#F4EEDE] transition hover:bg-[#1d3158] focus:outline-none focus:ring-2 focus:ring-[#B8924A] focus:ring-offset-2 focus:ring-offset-[#07101f]"
            aria-label="Cerrar imagen completa"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="relative h-full max-h-[88vh] w-full max-w-6xl overflow-hidden rounded-2xl bg-[#14223D] shadow-2xl shadow-black/40">
            <Image
              src={displayedImage}
              alt={`${alt} — imagen completa`}
              fill
              sizes="100vw"
              className="object-contain p-3 md:p-6"
              onError={() => handleImageError(displayedImage)}
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
