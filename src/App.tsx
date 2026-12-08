/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState, useEffect} from 'react';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {GalleryAndReviewsPage} from './components/GalleryAndReviewsPage';
import {LocationAndBookingSection} from './components/LocationAndBookingSection';
import {Footer} from './components/Footer';
import type {InquiryPriority, PageId, ServiceId} from './data/serviceData';

const SECTION_IDS: PageId[] = [
  'ana-sayfa',
  'hizmetler',
  'galeri-yorumlar',
  'iletisim',
];

const MOBILE_TABS: {id: PageId; label: string}[] = [
  {id: 'ana-sayfa', label: 'Ana Sayfa'},
  {id: 'hizmetler', label: 'Hizmetler'},
  {id: 'galeri-yorumlar', label: 'Galeri & Yorum'},
  {id: 'iletisim', label: 'Konum & Randevu'},
];

export default function App() {
  const [activeSection, setActiveSection] = useState<PageId>('ana-sayfa');
  const [selectedService, setSelectedService] = useState<ServiceId>('mekanik');
  const [selectedPriority, setSelectedPriority] =
    useState<InquiryPriority>('randevu');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as PageId;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      {rootMargin: '-25% 0px -60% 0px', threshold: 0.01},
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: PageId) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
    try {
      window.history.replaceState(null, '', `#${sectionId}`);
    } catch {
      // Ignore history errors
    }
  };

  const handleBookClick = () => {
    const formEl = document.getElementById('randevu-form');
    if (formEl) {
      setActiveSection('iletisim');
      formEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    } else {
      scrollToSection('iletisim');
    }
  };

  const handleSelectServiceAndBook = (
    serviceId: ServiceId,
    priority?: InquiryPriority,
  ) => {
    setSelectedService(serviceId);
    if (priority) {
      setSelectedPriority(priority);
    }
    handleBookClick();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-[#FAFAFA]">
      <Header
        activePage={activeSection}
        onNavigate={scrollToSection}
        onBookClick={handleBookClick}
      />

      {/* Non-sticky compact quick-jump bar on mobile (< md) */}
      <div className="border-b border-zinc-800 bg-[#111114] px-4 py-2.5 md:hidden">
        <nav
          aria-label="Hızlı bölüm geçişi"
          className="flex items-center gap-1.5 overflow-x-auto">
          {MOBILE_TABS.map((tab) => {
            const active = activeSection === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#F97316] text-zinc-950'
                    : 'bg-zinc-900 text-zinc-300 hover:text-white'
                }`}>
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      <main className="flex-1">
        <HeroSection
          onNavigate={scrollToSection}
          onPrimaryCta={handleBookClick}
        />
        <ServicesSection
          selectedService={selectedService}
          selectedPriority={selectedPriority}
          onSelectServiceAndBook={handleSelectServiceAndBook}
          onSelectPriority={setSelectedPriority}
        />
        <GalleryAndReviewsPage />
        <LocationAndBookingSection
          selectedService={selectedService}
          selectedPriority={selectedPriority}
          onChangeService={setSelectedService}
          onChangePriority={setSelectedPriority}
        />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
