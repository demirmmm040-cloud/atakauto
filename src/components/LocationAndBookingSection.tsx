import {useState, useEffect, type FormEvent} from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Copy,
  Check,
  ExternalLink,
  AlertTriangle,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICES,
  WORKING_HOURS,
  getGaziantepOpenStatus,
  type InquiryPriority,
  type ServiceId,
} from '../data/serviceData';

interface LocationAndBookingSectionProps {
  selectedService: ServiceId;
  selectedPriority: InquiryPriority;
  onChangeService: (serviceId: ServiceId) => void;
  onChangePriority: (priority: InquiryPriority) => void;
}

interface SavedInquiry {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  serviceId: ServiceId;
  priority: InquiryPriority;
  timeSlot: string;
  note: string;
  createdAt: string;
}

const INQUIRIES_STORAGE_KEY = 'atak_oto_inquiries_v1';

const TIME_SLOTS = [
  'Hafta içi Sabah (08:00 – 12:00)',
  'Hafta içi Öğleden Sonra (12:00 – 18:00)',
  'Cumartesi (08:00 – 15:00)',
  'En Yakın Uygun Saat',
];

function loadInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function LocationAndBookingSection({
  selectedService,
  selectedPriority,
  onChangeService,
  onChangePriority,
}: LocationAndBookingSectionProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SavedInquiry | null>(
    null,
  );
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    loadInquiries(),
  );

  const [openStatus, setOpenStatus] = useState(() =>
    getGaziantepOpenStatus(new Date()),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(getGaziantepOpenStatus(new Date()));
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.address);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setErrorMsg('Lütfen adınızı ve soyadınızı girin.');
      return;
    }
    if (digitsOnly.length < 10) {
      setErrorMsg('Lütfen geçerli bir telefon numarası girin (en az 10 hane).');
      return;
    }

    const record: SavedInquiry = {
      id: `AT-${Date.now().toString().slice(-5)}`,
      name: cleanName,
      phone: phone.trim(),
      vehicle: vehicle.trim() || 'Belirtilmedi',
      serviceId: selectedService,
      priority: selectedPriority,
      timeSlot,
      note: note.trim(),
      createdAt: new Date().toLocaleString('tr-TR', {
        dateStyle: 'short',
        timeStyle: 'short',
      }),
    };

    const nextList = [record, ...savedInquiries].slice(0, 5);
    setSavedInquiries(nextList);
    try {
      window.localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify(nextList),
      );
    } catch {
      // Ignore storage write errors
    }

    setSubmittedRecord(record);
    setErrorMsg('');
  };

  const getServiceLabel = (id: ServiceId) =>
    SERVICES.find((s) => s.id === id)?.shortTitle ?? id;

  const getPriorityLabel = (p: InquiryPriority) => {
    if (p === 'butce') return 'Bütçe & İşlem Ön Bilgisi';
    if (p === 'konum') return 'Konum & Telefon Teyidi';
    return 'Randevu Planlama';
  };

  const handleCopyRecordSummary = async (record: SavedInquiry) => {
    const summaryText = [
      `ATAK OTO ÖZEL SERVİS GAZİANTEP - Talep (${record.id})`,
      `Ad Soyad: ${record.name}`,
      `Telefon: ${record.phone}`,
      `Araç: ${record.vehicle}`,
      `Hizmet: ${getServiceLabel(record.serviceId)}`,
      `Öncelik: ${getPriorityLabel(record.priority)}`,
      `Tercih Edilen Zaman: ${record.timeSlot}`,
      record.note ? `Not: ${record.note}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  const handleClearHistory = () => {
    setSavedInquiries([]);
    try {
      window.localStorage.removeItem(INQUIRIES_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <section id="iletisim" className="scroll-mt-16 bg-[#09090B] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-medium text-zinc-400">
            Şehitkamil Sanayi · Adres Teyidi &amp; Randevu
          </p>
          <h2
            className="font-display mt-3 font-bold tracking-tight text-white leading-[1.02]"
            style={{
              fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)',
              textWrap: 'balance',
            }}>
            KONUM TEYİDİ. <span className="text-[#F97316]">HIZLI RANDEVU.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left column: Location, Hours & Verification Note */}
          <div className="space-y-6 lg:col-span-5">
            {/* Verification Advisory Card */}
            <div className="rounded-xl border border-[#F97316]/50 bg-[#F97316]/10 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Gitmeden Önce Adres ve Telefon Teyidi Yapın
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                    {BUSINESS_INFO.verificationWarning}
                  </p>
                </div>
              </div>
            </div>

            {/* Address & Direct Actions */}
            <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F97316]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Açık Adres ({BUSINESS_INFO.landmark})
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-white">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-[#18181B] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#F97316] hover:text-[#F97316]">
                  {copiedAddress ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Adres Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>Adresi Kopyala</span>
                    </>
                  )}
                </button>

                <a
                  href={BUSINESS_INFO.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-700 bg-[#18181B] px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-[#F97316] hover:text-[#F97316]">
                  <ExternalLink
                    className="h-3.5 w-3.5 text-zinc-400"
                    aria-hidden="true"
                  />
                  <span>Haritada Aç</span>
                </a>
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-5 w-5 shrink-0 text-[#F97316]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-zinc-400">
                        İletişim ve Randevu Hattı
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 block font-mono text-base font-semibold text-white tabular-nums hover:text-[#F97316]">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                  <span className="text-xs text-zinc-400">
                    Randevu önerilir
                  </span>
                </div>
              </div>
            </div>

            {/* Working Hours Card */}
            <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Clock
                    className="h-4 w-4 text-[#F97316]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-semibold text-white">
                    Çalışma Saatleri
                  </h3>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    openStatus.isOpen ? 'text-emerald-400' : 'text-[#F97316]'
                  }`}>
                  {openStatus.label}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-zinc-400">
                {openStatus.detail}
              </p>

              <dl className="mt-4 divide-y divide-zinc-800 border-t border-zinc-800">
                {WORKING_HOURS.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-center justify-between py-2.5 text-sm">
                    <dt className="text-zinc-400">{row.days}</dt>
                    <dd
                      className={`font-mono tabular-nums ${
                        row.isClosed
                          ? 'font-medium text-zinc-500'
                          : 'font-semibold text-white'
                      }`}>
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right column: Interactive Appointment & Inquiry Form */}
          <div id="randevu-form" className="scroll-mt-20 lg:col-span-7">
            <div className="rounded-xl border border-zinc-800 bg-[#111114] p-6 sm:p-8">
              <p className="text-xs font-medium text-zinc-400">
                Ön Talep &amp; Randevu Formu
              </p>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-white">
                İşlem, Bütçe veya Randevu Talebi Oluşturun
              </h2>
              <p className="mt-2 text-sm text-zinc-300">
                Bilgilerinizi doldurarak talep özetinizi hazırlayabilir veya
                doğrudan{' '}
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-mono font-semibold text-[#F97316] tabular-nums hover:underline">
                  {BUSINESS_INFO.phoneDisplay}
                </a>{' '}
                üzerinden arayabilirsiniz.
              </p>

              {submittedRecord ? (
                <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-white">
                        Talebiniz Hazırlandı · Referans {submittedRecord.id}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-300">
                        Hızlı teyit ve kesin saat onayı için aşağıdaki özeti
                        kopyalayabilir veya servisimizi doğrudan arayabilirsiniz.
                      </p>

                      <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-zinc-800 pt-4 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-xs text-zinc-400">Ad Soyad</dt>
                          <dd className="font-medium text-white">
                            {submittedRecord.name}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-400">Telefon</dt>
                          <dd className="font-mono font-medium text-white tabular-nums">
                            {submittedRecord.phone}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-400">
                            Seçilen İşlem
                          </dt>
                          <dd className="font-medium text-white">
                            {getServiceLabel(submittedRecord.serviceId)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-400">
                            Öncelikli Konu
                          </dt>
                          <dd className="font-medium text-white">
                            {getPriorityLabel(submittedRecord.priority)}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-400">Araç</dt>
                          <dd className="font-medium text-white">
                            {submittedRecord.vehicle}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-xs text-zinc-400">
                            Tercih Edilen Saat
                          </dt>
                          <dd className="font-medium text-white">
                            {submittedRecord.timeSlot}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F97316] px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap shrink-0 hover:bg-[#FB923C]">
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Teyit İçin Ara</span>
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyRecordSummary(submittedRecord)
                          }
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-zinc-700 bg-[#18181B] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 hover:border-[#F97316] hover:text-[#F97316]">
                          {copiedSummary ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-emerald-400"
                                aria-hidden="true"
                              />
                              <span>Özeti Kopyalandı</span>
                            </>
                          ) : (
                            <>
                              <Copy
                                className="h-3.5 w-3.5 text-zinc-400"
                                aria-hidden="true"
                              />
                              <span>Talep Özetini Kopyala</span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => setSubmittedRecord(null)}
                          className="min-h-[42px] cursor-pointer px-3 py-2 text-xs font-medium text-zinc-400 hover:text-white">
                          Yeni Talep Oluştur
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-5"
                  noValidate>
                  {/* Service selector buttons */}
                  <div>
                    <span className="block text-xs font-semibold text-zinc-200">
                      İşlem / Arıza Alanı
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {SERVICES.map((srv) => {
                        const active = selectedService === srv.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => onChangeService(srv.id)}
                            className={`min-h-[42px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                              active
                                ? 'border-[#F97316] bg-[#F97316] text-zinc-950'
                                : 'border-zinc-700 bg-[#09090B] text-zinc-300 hover:border-zinc-500 hover:text-white'
                            }`}>
                            {srv.shortTitle}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Priority selector */}
                  <div>
                    <span className="block text-xs font-semibold text-zinc-200">
                      Öncelik Verdiğiniz Detay
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          {id: 'randevu', label: 'Randevu Almak'},
                          {id: 'butce', label: 'Bütçe & İşlem Bilgisi'},
                          {id: 'konum', label: 'Konum & Yol Teyidi'},
                        ] as const
                      ).map((opt) => {
                        const active = selectedPriority === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onChangePriority(opt.id)}
                            className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                              active
                                ? 'border-white bg-white text-zinc-950'
                                : 'border-zinc-700 bg-[#09090B] text-zinc-300 hover:border-zinc-500 hover:text-white'
                            }`}>
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-semibold text-zinc-200">
                        Ad Soyad <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Örn. Ahmet Yılmaz"
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold text-zinc-200">
                        Telefon Numarası{' '}
                        <span className="text-[#F97316]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="05XX XXX XX XX"
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 font-mono text-sm text-white tabular-nums placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-vehicle"
                        className="block text-xs font-semibold text-zinc-200">
                        Araç Marka / Model / Yıl
                      </label>
                      <input
                        id="booking-vehicle"
                        type="text"
                        value={vehicle}
                        onChange={(e) => setVehicle(e.target.value)}
                        placeholder="Örn. Fiat Egea 1.4 Fire 2020"
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-timeslot"
                        className="block text-xs font-semibold text-zinc-200">
                        Uygun Zaman Dilimi
                      </label>
                      <select
                        id="booking-timeslot"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white focus:border-[#F97316] focus:outline-none">
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-note"
                      className="block text-xs font-semibold text-zinc-200">
                      Arıza veya İşlem Notu
                    </label>
                    <textarea
                      id="booking-note"
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Yaşadığınız belirtiyi veya yaptırmak istediğiniz bakımı kısaca yazabilirsiniz..."
                      className="mt-1.5 w-full rounded-lg border border-zinc-700 bg-[#09090B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#F97316] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p
                      className="text-xs font-medium text-red-400"
                      role="alert">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-zinc-400">
                      Hafta içi 08:00–18:00 · Cumartesi 08:00–15:00
                    </p>
                    <button
                      type="submit"
                      className="min-h-[44px] cursor-pointer rounded-lg bg-[#F97316] px-6 py-2.5 text-sm font-bold text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#FB923C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]">
                      Talep Özeti Oluştur
                    </button>
                  </div>
                </form>
              )}

              {/* Locally saved requests history */}
              {savedInquiries.length > 0 && (
                <div className="mt-8 border-t border-zinc-800 pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-xs font-semibold text-zinc-300">
                      Son Hazırlanan Talepleriniz
                    </h3>
                    <button
                      type="button"
                      onClick={handleClearHistory}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs text-zinc-400 hover:text-white">
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Temizle</span>
                    </button>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {savedInquiries.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-zinc-800 bg-[#09090B] px-4 py-2.5 text-xs">
                        <div className="text-zinc-300">
                          <span className="font-mono font-semibold text-[#F97316]">
                            {item.id}
                          </span>
                          <span aria-hidden="true" className="mx-2 text-zinc-600">
                            ·
                          </span>
                          <span>{getServiceLabel(item.serviceId)}</span>
                          <span aria-hidden="true" className="mx-2 text-zinc-600">
                            ·
                          </span>
                          <span>{item.vehicle}</span>
                        </div>
                        <span className="font-mono text-zinc-500 tabular-nums">
                          {item.createdAt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
