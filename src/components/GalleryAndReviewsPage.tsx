import {useState, useEffect} from 'react';
import {X, Expand} from 'lucide-react';
import {WORKSHOP_PHOTOS, type WorkshopPhoto} from '../data/serviceData';
import {ResilientImage} from './ResilientImage';
import {ReviewsSection} from './ReviewsSection';

export function GalleryAndReviewsPage() {
  const [lightboxPhoto, setLightboxPhoto] = useState<WorkshopPhoto | null>(
    null,
  );

  useEffect(() => {
    if (!lightboxPhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxPhoto]);

  return (
    <section
      id="galeri-yorumlar"
      className="scroll-mt-16 border-b border-zinc-800 bg-[#09090B] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium text-zinc-400">
            Atölye Fotoğrafları &amp; Müşteri Değerlendirmeleri
          </p>
          <h2
            className="font-display mt-3 font-bold tracking-tight text-white leading-[1.02]"
            style={{
              fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)',
              textWrap: 'balance',
            }}>
            GERÇEK ATÖLYEMİZ.{' '}
            <span className="text-[#F97316]">4,4 PUANLI GÜVEN.</span>
          </h2>
          <p className="mt-3 max-w-[64ch] text-base text-zinc-300">
            Şehitkamil Sanayi Özyazıcı Ticaret Merkezi’ndeki servis
            cephemiz, lift istasyonumuz ve Google üzerinden paylaşılan 17
            müşteri değerlendirmesi.
          </p>
        </div>

        {/* 4 Real Workshop Photos Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {WORKSHOP_PHOTOS.map((photo, index) => {
            const colSpan =
              index === 1
                ? 'md:col-span-8'
                : index === 0
                  ? 'md:col-span-4'
                  : index === 2
                    ? 'md:col-span-5'
                    : 'md:col-span-7';

            return (
              <figure
                key={photo.id}
                className={`${colSpan} group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]`}>
                <div className="relative overflow-hidden bg-zinc-950">
                  <ResilientImage
                    src={photo.src}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                      index === 1
                        ? 'aspect-[16/10] md:h-80 md:aspect-auto'
                        : index === 3
                          ? 'aspect-[4/3] md:h-80 md:aspect-auto object-contain bg-[#09090B]'
                          : 'aspect-[3/4] md:h-80 md:aspect-auto'
                    } ${photo.objectPositionClass ?? 'object-center'}`}
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    aria-label={`${photo.title} fotoğrafını büyüt`}
                    className="absolute right-3 bottom-3 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-zinc-700 bg-black/80 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-colors hover:border-[#F97316] hover:text-[#F97316]">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Büyüt</span>
                  </button>
                </div>

                <figcaption className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h2 className="font-display text-base font-bold text-white">
                      {photo.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {photo.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Lightbox Modal */}
        {lightboxPhoto && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.title}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4">
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-xl border border-zinc-700 bg-[#111114]">
              <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
                <p className="font-display text-sm font-bold text-white">
                  {lightboxPhoto.title}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Görseli kapat"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-700 text-zinc-300 hover:border-[#F97316] hover:text-[#F97316]">
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <div className="bg-black p-2 sm:p-4">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.title}
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
                />
              </div>
              <p className="border-t border-zinc-800 px-5 py-3 text-xs text-zinc-400">
                {lightboxPhoto.caption}
              </p>
            </div>
          </div>
        )}

        {/* Google Reviews Section */}
        <div className="mt-14">
          <ReviewsSection />
        </div>
      </div>
    </section>
  );
}
