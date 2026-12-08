import {useState} from 'react';
import {ArrowRight, Check} from 'lucide-react';
import {
  SERVICES,
  SPECIAL_APPLICATIONS,
  type InquiryPriority,
  type ServiceId,
  type ServiceItem,
} from '../data/serviceData';
import {ResilientImage} from './ResilientImage';

interface ServicesSectionProps {
  selectedService: ServiceId;
  selectedPriority: InquiryPriority;
  onSelectServiceAndBook: (serviceId: ServiceId, priority?: InquiryPriority) => void;
  onSelectPriority: (priority: InquiryPriority) => void;
}

const FILTER_OPTIONS: {id: 'all' | ServiceId; label: string}[] = [
  {id: 'all', label: 'Tümü'},
  {id: 'mekanik', label: 'Oto Mekanik'},
  {id: 'otogaz', label: 'Otogaz (LPG)'},
  {id: 'elektrik', label: 'Oto Elektrik'},
  {id: 'klima', label: 'Oto Klima'},
];

const PRIORITY_OPTIONS: {id: InquiryPriority; label: string; helper: string}[] = [
  {
    id: 'randevu',
    label: 'Randevu Planlama',
    helper: 'Hafta içi 08:00–18:00 veya Cumartesi 08:00–15:00 arası uygun servis saati ayırtın.',
  },
  {
    id: 'butce',
    label: 'Bütçe & İşlem Ön Bilgisi',
    helper: 'Aracınızın marka/modeline göre işlem süresi ve tahmini maliyet aralığını öğrenin.',
  },
  {
    id: 'konum',
    label: 'Konum & Telefon Teyidi',
    helper: 'Sanayi 60729 Nolu Cadde No: 13/B adresini ve doğru servis girişini teyit edin.',
  },
];

export function ServicesSection({
  selectedService,
  selectedPriority,
  onSelectServiceAndBook,
  onSelectPriority,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceId>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.id === activeFilter);

  const activePriorityInfo =
    PRIORITY_OPTIONS.find((p) => p.id === selectedPriority) ?? PRIORITY_OPTIONS[0];

  return (
    <section
      id="hizmetler"
      className="scroll-mt-16 border-b border-zinc-800 bg-[#09090B] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-zinc-400">
              Uzmanlık Alanları · Şehitkamil Sanayi
            </p>
            <h2
              className="font-display mt-3 font-bold tracking-tight text-white leading-[1.02]"
              style={{
                fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)',
                textWrap: 'balance',
              }}>
              4 ANA BİRİM. <span className="text-[#F97316]">NET ÇÖZÜM.</span>
            </h2>
            <p className="mt-3 max-w-[62ch] text-base text-zinc-300">
              Aracınız için işlem alanını seçerek kapsamı inceleyebilir, bütçe
              veya randevu önceliğinize göre doğrudan talep oluşturabilirsiniz.
            </p>
          </div>

          {/* Interactive service filter tabs */}
          <div
            role="tablist"
            aria-label="Hizmet kategorisi filtresi"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#111114] p-1">
            {FILTER_OPTIONS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F97316] ${
                    isActive
                      ? 'bg-[#F97316] text-zinc-950'
                      : 'text-zinc-400 hover:bg-zinc-800 hover:text-white'
                  }`}>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority selector strip */}
        <div className="mt-8 rounded-xl border border-zinc-800 bg-[#111114] p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Öncelikli İhtiyacınız Nedir?
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                {activePriorityInfo.helper}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {PRIORITY_OPTIONS.map((option) => {
                const isSelected = selectedPriority === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => onSelectPriority(option.id)}
                    className={`min-h-[40px] cursor-pointer rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] ${
                      isSelected
                        ? 'border-[#F97316] bg-[#F97316] text-zinc-950'
                        : 'border-zinc-700 bg-[#18181B] text-zinc-200 hover:border-zinc-500 hover:text-white'
                    }`}>
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Service Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleServices.map((service: ServiceItem, idx: number) => {
            const isWide =
              activeFilter === 'all' ? idx === 0 || idx === 3 : true;
            const colSpanClass =
              activeFilter === 'all'
                ? isWide
                  ? 'lg:col-span-7'
                  : 'lg:col-span-5'
                : 'lg:col-span-12';
            const isPreselected = selectedService === service.id;

            return (
              <article
                key={service.id}
                className={`${colSpanClass} flex flex-col justify-between overflow-hidden rounded-xl border bg-[#111114] transition-colors duration-150 ${
                  isPreselected ? 'border-[#F97316]' : 'border-zinc-800'
                }`}>
                <div>
                  <div className="border-b border-zinc-800 bg-zinc-950">
                    <ResilientImage
                      src={service.imageUrl}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="aspect-[16/9] w-full object-cover sm:aspect-[4/3] lg:h-64 lg:aspect-auto"
                    />
                  </div>

                  <div className="p-6">
                    <h2 className="font-display text-xl font-bold tracking-tight text-white">
                      <span className="mr-2 font-mono text-base font-semibold text-[#F97316] tabular-nums">
                        {service.number}
                      </span>
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {service.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-5 border-t border-zinc-800 pt-5 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-semibold text-white">
                          Yapılan İşlemler
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                          {service.scopeItems.map((scope) => (
                            <li key={scope} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]"
                                aria-hidden="true"
                              />
                              <span>{scope}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-white">
                          Sık Gelen Belirtiler
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-zinc-400">
                          {service.commonSymptoms.map((symptom) => (
                            <li key={symptom} className="flex items-start gap-2">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#F97316]"
                              />
                              <span>{symptom}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 bg-[#16161A] px-6 py-4">
                  <p className="text-xs text-zinc-400">{service.processNote}</p>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectServiceAndBook(service.id, selectedPriority)
                    }
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-[#111114] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#F97316] hover:text-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
                    <span>{service.shortTitle} İçin Talep Oluştur</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Storefront Specialized Operations Strip */}
        <div className="mt-10 border-t border-zinc-800 pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white">
              Özel Uygulamalar ve Cihazlı Kontroller
            </h2>
            <p className="text-xs text-zinc-400">
              Servis cephemizde yer alan ileri seviye arıza çözümleri
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SPECIAL_APPLICATIONS.map((spec) => (
              <div
                key={spec.number}
                className="rounded-xl border border-zinc-800 bg-[#111114] p-6">
                <span className="font-mono text-sm font-semibold text-[#F97316] tabular-nums">
                  {spec.number}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">
                  {spec.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {spec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
