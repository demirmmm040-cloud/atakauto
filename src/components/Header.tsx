import {BUSINESS_INFO, type PageId} from '../data/serviceData';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onBookClick: () => void;
}

const NAV_ITEMS: {id: PageId; label: string}[] = [
  {id: 'ana-sayfa', label: 'Ana Sayfa'},
  {id: 'hizmetler', label: 'Hizmetler'},
  {id: 'galeri-yorumlar', label: 'Galeri & Yorum'},
  {id: 'iletisim', label: 'Konum & İletişim'},
];

export function Header({activePage, onNavigate, onBookClick}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-[#09090B]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('ana-sayfa')}
          className="cursor-pointer font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316]">
          {BUSINESS_INFO.brandShort}
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Ana sayfa gezinmesi"
          className="hidden md:flex items-center gap-7 text-sm font-medium">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F97316] ${
                  isActive
                    ? 'text-[#F97316] underline decoration-[#F97316] decoration-2 underline-offset-8'
                    : 'text-zinc-400 hover:text-white'
                }`}>
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="min-h-[40px] cursor-pointer rounded-lg bg-[#F97316] px-4 py-2 text-sm font-semibold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
            Randevu Al
          </button>
        </div>
      </div>
    </header>
  );
}
