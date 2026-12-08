import {BUSINESS_INFO, type PageId} from '../data/serviceData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({onNavigate}: FooterProps) {
  return (
    <footer className="border-t border-zinc-800 bg-[#09090B] py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-base font-bold tracking-tight text-white">
              {BUSINESS_INFO.fullName}
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">
              {BUSINESS_INFO.address}
            </p>
            <p className="mt-1 font-mono text-sm text-zinc-300 tabular-nums">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#F97316] hover:underline">
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span className="font-sans text-xs text-zinc-400">
                Hafta içi 08:00–18:00 · Cumartesi 08:00–15:00
              </span>
            </p>
          </div>

          <nav
            aria-label="Alt menü"
            className="flex flex-wrap items-center gap-6 text-sm text-zinc-400">
            <button
              type="button"
              onClick={() => onNavigate('ana-sayfa')}
              className="cursor-pointer hover:text-[#F97316]">
              Ana Sayfa
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hizmetler')}
              className="cursor-pointer hover:text-[#F97316]">
              Hizmetler
            </button>
            <button
              type="button"
              onClick={() => onNavigate('galeri-yorumlar')}
              className="cursor-pointer hover:text-[#F97316]">
              Galeri &amp; Yorum
            </button>
            <button
              type="button"
              onClick={() => onNavigate('iletisim')}
              className="cursor-pointer hover:text-[#F97316]">
              Konum &amp; İletişim
            </button>
          </nav>
        </div>

        <div className="mt-8 border-t border-zinc-800 pt-6 text-xs text-zinc-500">
          <p>
            Not: Gaziantep Sanayi bölgesindeki benzer isimli işletmelerle
            karışıklık yaşanmaması için ziyaret öncesi adres (60729 Nolu Cadde
            No: 13/B) ve telefon teyidi yapılması önerilir. Değerlendirmeler
            Google kullanıcı yorumlarına dayanmaktadır ve doğrulanmamıştır.
          </p>
        </div>
      </div>
    </footer>
  );
}
