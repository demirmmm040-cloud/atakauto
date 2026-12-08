import {
  Phone,
  ArrowUpRight,
  Star,
  Wrench,
  Images,
  MapPin,
} from 'lucide-react';
import {BUSINESS_INFO, type PageId} from '../data/serviceData';
import {ResilientImage} from './ResilientImage';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
  onPrimaryCta: () => void;
}

export function HeroSection({onNavigate, onPrimaryCta}: HeroSectionProps) {
  return (
    <section id="ana-sayfa" className="scroll-mt-16 border-b border-zinc-800 bg-[#09090B]">
      <div className="mx-auto max-w-[1200px] px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-12 lg:pb-14">
        {/* Top Monumental Display Split */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-7 lg:py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-400">
                <span>{BUSINESS_INFO.fullName}</span>
                <span aria-hidden="true" className="mx-2 text-zinc-600">
                  ·
                </span>
                <span className="text-[#F97316]">{BUSINESS_INFO.district}</span>
              </p>

              <h1
                className="font-display mt-5 font-bold tracking-tight text-white leading-[0.98]"
                style={{
                  fontSize: 'clamp(2.75rem, 6vw, 5rem)',
                  textWrap: 'balance',
                }}>
                HIZLI ÇÖZÜM.{' '}
                <span className="text-[#F97316]">TEMİZ İŞÇİLİK.</span>
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-zinc-300 sm:text-lg">
                Mekanik, otogaz, oto elektrik ve klima tek serviste. Şehitkamil
                Sanayi 60729 Nolu Cadde’de aracınızı gönül rahatlığıyla teslim
                edebileceğiniz düzenli özel servis.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[#F97316] px-6 py-3 text-sm font-bold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
                <span>Randevu ve Ön Bilgi Al</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#141416] px-5 py-3 font-mono text-sm font-medium text-white tabular-nums whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
                <Phone className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Dual Real Workshop Photography Showcase */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]">
              <ResilientImage
                src={BUSINESS_INFO.heroFacadeImage}
                alt="Atak Oto Özel Servis Özyazıcı Ticaret Merkezi ön cephe"
                fallbackTitle="ATAK OTO ÖN CEPHE"
                className="aspect-[3/4] w-full object-cover object-[50%_28%] lg:h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                <p className="text-xs font-semibold text-white">
                  Özyazıcı Ticaret Merkezi
                </p>
                <p className="text-xs text-zinc-300">60729 Nolu Cadde No: 13/B</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]">
              <ResilientImage
                src={BUSINESS_INFO.heroLiftImage}
                alt="Atak Oto lift üzerinde ön takım ve mekanik onarım"
                fallbackTitle="MEKANİK & LİFT ALANI"
                className="aspect-[3/4] w-full object-cover object-center lg:h-full"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                <p className="text-xs font-semibold text-white">
                  Mekanik &amp; Lift İstasyonu
                </p>
                <p className="text-xs text-zinc-300">Ön takım, fren ve bakım</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column summary strip */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#111114] p-5">
            <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <Star
                className="h-3.5 w-3.5 fill-[#F97316] text-[#F97316]"
                aria-hidden="true"
              />
              <span>Google Puanı</span>
            </div>
            <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
              {BUSINESS_INFO.ratingAverage} / 5
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {BUSINESS_INFO.reviewCount} kullanıcı değerlendirmesi
            </p>
          </div>

          <div className="bg-[#111114] p-5">
            <p className="text-xs font-medium text-zinc-400">
              Servis Kapsamı
            </p>
            <p className="mt-1.5 text-base font-semibold text-white">
              Mekanik · Otogaz · Klima
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Oto elektrik, DPF/EGR, petek temizliği
            </p>
          </div>

          <div className="bg-[#111114] p-5">
            <p className="text-xs font-medium text-zinc-400">
              Çalışma Saatleri
            </p>
            <p className="mt-1.5 font-mono text-base font-semibold text-white tabular-nums">
              08:00 – 18:00
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Hafta içi · Cumartesi 08:00–15:00
            </p>
          </div>

          <div className="bg-[#111114] p-5">
            <p className="text-xs font-medium text-zinc-400">
              Konum Teyidi
            </p>
            <p className="mt-1.5 text-base font-semibold text-white">
              60729 Nolu Cadde No: 13/B
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              27110 Şehitkamil / Gaziantep
            </p>
          </div>
        </div>

        {/* Concise Page-Jump Directory so Home stays short & scannable */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('hizmetler')}
            className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 text-left transition-colors duration-150 hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#F97316]">
                  01. HİZMETLER
                </span>
                <Wrench
                  className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#F97316]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-display mt-3 text-xl font-bold text-white">
                İşlem &amp; Uzmanlık Alanları
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Mekanik, otogaz, elektrik, klima gaz dolumu, DPF/EGR ve göğüs
                sökmeden petek temizliği detayları.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316]">
              <span>Hizmetleri İncele</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('galeri-yorumlar')}
            className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 text-left transition-colors duration-150 hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#F97316]">
                  02. GALERİ &amp; YORUM
                </span>
                <Images
                  className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#F97316]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-display mt-3 text-xl font-bold text-white">
                Atölye Fotoğrafları &amp; 17 Yorum
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Gerçek servis girişimiz, atölye fotoğrafları ve Google’daki 4,4
                puanlı müşteri yorumlarının tamamı.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316]">
              <span>Galeri ve Yorumlara Git</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('iletisim')}
            className="group flex cursor-pointer flex-col justify-between rounded-xl border border-zinc-800 bg-[#111114] p-6 text-left transition-colors duration-150 hover:border-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#F97316]">
                  03. KONUM &amp; RANDEVU
                </span>
                <MapPin
                  className="h-4 w-4 text-zinc-400 transition-colors group-hover:text-[#F97316]"
                  aria-hidden="true"
                />
              </div>
              <h2 className="font-display mt-3 text-xl font-bold text-white">
                Adres Teyidi &amp; Randevu Talebi
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Benzer isimli işletmelerle karışmaması için konum teyidi,
                çalışma saatleri ve hızlı talep formu.
              </p>
            </div>
            <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F97316]">
              <span>Konum &amp; Randevu Aç</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
