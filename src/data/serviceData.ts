export type PageId = 'ana-sayfa' | 'hizmetler' | 'galeri-yorumlar' | 'iletisim';

export type ServiceId = 'mekanik' | 'otogaz' | 'elektrik' | 'klima';

export type InquiryPriority = 'randevu' | 'butce' | 'konum';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  imageUrl?: string;
  imageAlt: string;
  scopeItems: string[];
  commonSymptoms: string[];
  processNote: string;
}

export interface WorkshopPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  aspectClass: string;
  objectPositionClass?: string;
  isCompact?: boolean;
}

export interface SpecialApplication {
  number: string;
  title: string;
  detail: string;
}

export interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  comment: string;
  edited?: boolean;
  isLocalDraft?: boolean;
}

export interface WorkingHourRow {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export const BUSINESS_INFO = {
  brandShort: 'ATAK OTO',
  fullName: 'ATAK OTO ÖZEL SERVİS GAZİANTEP',
  district: 'Şehitkamil Sanayi',
  landmark: 'Özyazıcı Ticaret Merkezi',
  address: 'Sanayi, 60729 Nolu Cadde No: 13/B, 27110 Şehitkamil/Gaziantep',
  phoneDisplay: '+90 536 397 97 99',
  phoneHref: 'tel:+905363979799',
  socialHandle: '@atakotoozelservis',
  ratingAverage: '4,4',
  reviewCount: 17,
  highlightQuote: 'Hızlı çözüm ve güler yüz için teşekkürler',
  verificationWarning:
    'Gaziantep Sanayi bölgesinde benzer isimlerle kayıtlı farklı işletmeler bulunmaktadır. Yola çıkmadan önce 60729 Nolu Cadde No: 13/B (Özyazıcı Ticaret Merkezi) adresini ve +90 536 397 97 99 telefon numarasını teyit etmeniz önerilir.',
  heroLiftImage: '/assets/aistudio/unnamed__57__5c91c881.webp',
  heroFacadeImage: '/assets/aistudio/unnamed__58__71f3ffd3.webp',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Sanayi+60729+Nolu+Cadde+No+13%2FB+27110+%C5%9Eehitkamil+Gaziantep',
};

export const WORKSHOP_PHOTOS: WorkshopPhoto[] = [
  {
    id: 'facade-day',
    src: '/assets/aistudio/unnamed__58__71f3ffd3.webp',
    title: 'Özyazıcı Ticaret Merkezi · Ön Cephe',
    caption:
      'Şehitkamil Sanayi girişimiz. Mekanik, oto elektrik, klima, otogaz ve kalorifer petek temizliği tabelasıyla doğrudan servis alanı.',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_28%]',
  },
  {
    id: 'lift-bay',
    src: '/assets/aistudio/unnamed__57__5c91c881.webp',
    title: 'Hidrolik Lift & Ön Takım Bakım Alanı',
    caption:
      'Ön takım, fren, aks ve yürüyen aksam kontrollerinin yapıldığı lift istasyonumuz.',
    aspectClass: 'aspect-[16/10]',
    objectPositionClass: 'object-center',
  },
  {
    id: 'facade-ac',
    src: '/assets/aistudio/unnamed__59__0378d496.webp',
    title: 'Klima Gaz Dolumu & Çift Araç Kabulü',
    caption:
      'Aynı anda birden fazla aracın işlem görebildiği kapalı atölye ve klima gaz dolum bölümü.',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-[50%_40%]',
  },
  {
    id: 'night-bay',
    src: '/assets/aistudio/indir_4600a01a.png',
    title: 'Atak Oto Konsept Cephe Görünümü',
    caption:
      'Turuncu ve siyah kurumsal kimliğimizle Atak Oto Özel Servis cephe tasarımı.',
    aspectClass: 'aspect-[3/4]',
    objectPositionClass: 'object-center',
    isCompact: true,
  },
];

export const SPECIAL_APPLICATIONS: SpecialApplication[] = [
  {
    number: '01.',
    title: 'Göğüs ve Torpido Sökmeden Kalorifer Petek Temizliği',
    detail:
      'İç konsol aksamına müdahale etmeden devirdaim temizleme cihazıyla ısıtma performansını geri kazandırır.',
  },
  {
    number: '02.',
    title: 'DPF, EGR ve AdBlue Arıza Onarımı',
    detail:
      'Dizel emisyon sistemlerindeki tıkanıklık, sensör ve çekiş düşüklüğü sorunlarında elektronik ve mekanik çözüm.',
  },
  {
    number: '03.',
    title: 'Duman Kaçak Testi',
    detail:
      'Emme manifoldu, turbo hortumları ve vakum hatlarındaki gözle görülmeyen hava kaçaklarını nokta atışı tespit eder.',
  },
];

export const WORKING_HOURS: WorkingHourRow[] = [
  {days: 'Pazartesi – Cuma', hours: '08:00 – 18:00'},
  {days: 'Cumartesi', hours: '08:00 – 15:00'},
  {days: 'Pazar', hours: 'Kapalı', isClosed: true},
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'mekanik',
    number: '01.',
    title: 'Oto Mekanik Onarım',
    shortTitle: 'Oto Mekanik',
    summary:
      'Periyodik bakımdan motor, fren ve ön takıma kadar tüm mekanik arızalarda düzenli işçilik, şeffaf parça kontrolü ve kalıcı çözüm.',
    imageUrl: '/assets/aistudio/unnamed__57__5c91c881.webp',
    imageAlt: 'Atak Oto lift üzerinde ön takım ve fren mekanik kontrolü',
    scopeItems: [
      'Periyodik yağ, filtre ve sıvı bakımları',
      'Fren balatası, disk ve hidrolik sistemi kontrolü',
      'Ön takım, süspansiyon ve yürüyen aksam onarımı',
      'Triger, debriyaj ve motor mekanik revizyonları',
    ],
    commonSymptoms: [
      'Frenlemede ses veya titreme',
      'Alt takımdan gelen vuruntu',
      'Hararet veya sıvı kaçağı',
      'Periyodik bakım zamanı',
    ],
    processNote: 'Ön kontrol sonrası işlem kapsamı ve tahmini süre netleştirilir.',
  },
  {
    id: 'otogaz',
    number: '02.',
    title: 'Otogaz (LPG) Sistemleri',
    shortTitle: 'Otogaz (LPG)',
    summary:
      'Gaziantep’te LPG dönüşüm, sıralı sistem ayarı, enjektör ve regülatör bakımı ile yakıt verimliliği ve sorunsuz sürüş.',
    imageUrl: '/src/assets/images/service_lpg_electric_1796725597204.jpg',
    imageAlt: 'Otogaz ve oto elektrik bilgisayarlı arıza tespit cihazı',
    scopeItems: [
      'Bilgisayarlı LPG kalibrasyonu ve yol ayarı',
      'LPG filtre değişimi ve gaz kaçağı kontrolü',
      'Regülatör (beyin) ve enjektör bakım/değişimi',
      'Benzinden gaza geçiş ve tekleme sorunlarının giderilmesi',
    ],
    commonSymptoms: [
      'LPG’de tekleme veya rölanti dalgalanması',
      'Yüksek yakıt tüketimi',
      'Gaz kokusu veya geç geçiş sorunu',
      'Motor arıza lambası yanması',
    ],
    processNote: 'Sızdırmazlık ve kalibrasyon değerleri cihazla test edilerek teslim edilir.',
  },
  {
    id: 'elektrik',
    number: '03.',
    title: 'Oto Elektrik & Elektronik',
    shortTitle: 'Oto Elektrik',
    summary:
      'Bilgisayarlı arıza tespitinden marş, şarj dinamosu, DPF/EGR/AdBlue elektroniği ve tesisat onarımına kadar hızlı müdahale.',
    imageUrl: '/src/assets/images/service_mechanic_engine_1796725597117.jpg',
    imageAlt: 'Oto elektrik ve motor elektroniği kontrolü',
    scopeItems: [
      'OBD bilgisayarlı arıza kodu okuma ve sensör testi',
      'Akü, marş motoru ve alternatör (şarj dinamosu) onarımı',
      'DPF, EGR, AdBlue ve duman kaçak testi uygulamaları',
      'Kısa devre ve akü kaçak akım ölçümü',
    ],
    commonSymptoms: [
      'Aracın geç çalışması veya hiç marş basmaması',
      'Akü, AdBlue veya motor arıza ikazı',
      'Far, cam veya gösterge arızaları',
      'Park halinde akü boşalması',
    ],
    processNote: 'Parça değiştirmeden önce tesisat ve akım ölçümleri yapılarak kök neden bulunur.',
  },
  {
    id: 'klima',
    number: '04.',
    title: 'Oto Klima & Kalorifer Bakımı',
    shortTitle: 'Oto Klima',
    summary:
      'Gaziantep sıcağında tam performans için klima gaz dolumu, kaçak testi, kompresör onarımı ve göğüs sökmeden kalorifer petek temizliği.',
    imageUrl: '/src/assets/images/service_climate_ac_1796725599566.jpg',
    imageAlt: 'Oto klima gaz dolum ve basınç test istasyonu',
    scopeItems: [
      'Otomatik istasyon ile vakumlu klima gazı dolumu',
      'Göğüs ve torpido sökmeden kalorifer petek temizliği',
      'Kaçak tespiti, hortum ve radyatör (kondenser) kontrolü',
      'Klima kompresörü ve polen filtresi bakımı',
    ],
    commonSymptoms: [
      'Klimanın yeterince soğutmaması',
      'Kaloriferin bir tarafının soğuk üflemesi',
      'Gazın kısa sürede eksilmesi',
      'Klima açıldığında koku veya ses gelmesi',
    ],
    processNote: 'Gaz basılmadan önce mutlaka sistem vakum ve basınç sızdırmazlık testinden geçer.',
  },
];

export const INITIAL_REVIEWS: GoogleReview[] = [
  {
    id: 'rev-1',
    author: 'Burak Doğan',
    rating: 5,
    dateLabel: 'bir ay önce',
    comment:
      'Bugüne kadar sanayiden gözüm korkardı bu yetkili servisle tanıştıktan sonra gönül rahatlığıyla arabamı bırakıp arkamı dönüp gidebiliyorum elinize sağlık ustalar…',
  },
  {
    id: 'rev-2',
    author: 'Seydi Vakkas Ceylan',
    rating: 5,
    dateLabel: '6 ay önce',
    comment:
      'Tam bir yetkili servis düzenli ve tertipli çalışıyor lar işçilik leri de çok güzel elinize emeğinize sağlık ustalar 🤍',
  },
  {
    id: 'rev-3',
    author: 'Hasan Demir',
    rating: 5,
    dateLabel: '6 ay önce',
    comment:
      'Ellerine emeklerine sağlık hem kişilikleri çok iyi hem işçiliklikleri çok iyi yaptıkları işin hakkını verdiler sagolsunlar varolsunlar',
  },
  {
    id: 'rev-4',
    author: 'Seydi Kodalak',
    rating: 5,
    dateLabel: '6 ay önce',
    comment:
      'Esnaf dediğin böyle olur adamlar işinin hakkını veriyor Allah bin kere razı olsun',
  },
  {
    id: 'rev-5',
    author: 'İzzet Çelebioğlu',
    rating: 5,
    dateLabel: '6 ay önce',
    comment:
      'İşini temiz ve dürüst yapan bir yer. Hızlı çözüm ve güler yüz için teşekkürler.',
  },
  {
    id: 'rev-6',
    author: 'Abdullah AVCİOĞLU',
    rating: 5,
    dateLabel: '4 yıl önce',
    edited: true,
    comment:
      "İşin ehli ve emeğin hakkını veriyorlar Gaziantep 'de en iyi LPG Derseniz …",
  },
  {
    id: 'rev-7',
    author: 'Yılmaz Boşnak',
    rating: 1,
    dateLabel: '3 yıl önce',
    comment: 'Çok iyidi',
  },
  {
    id: 'rev-8',
    author: 'celal polat',
    rating: 1,
    dateLabel: '4 yıl önce',
    comment: 'Kurumsal degil,',
  },
  {
    id: 'rev-9',
    author: 'Hamza Zirek',
    rating: 5,
    dateLabel: '4 ay önce',
    comment: '',
  },
  {
    id: 'rev-10',
    author: 'Enes ACAR',
    rating: 5,
    dateLabel: '2 yıl önce',
    comment: '',
  },
  {
    id: 'rev-11',
    author: 'ÖZKAN ISI',
    rating: 2,
    dateLabel: '3 yıl önce',
    comment: '',
  },
  {
    id: 'rev-12',
    author: 'Memik Agfindik',
    rating: 5,
    dateLabel: '3 yıl önce',
    comment: '',
  },
  {
    id: 'rev-13',
    author: 'Taner METE',
    rating: 5,
    dateLabel: '4 yıl önce',
    comment: '',
  },
  {
    id: 'rev-14',
    author: 'kadir can',
    rating: 5,
    dateLabel: '4 yıl önce',
    comment: '',
  },
  {
    id: 'rev-15',
    author: 'Emre Maaşoğlu',
    rating: 5,
    dateLabel: '4 yıl önce',
    comment: '',
  },
  {
    id: 'rev-16',
    author: 'Yusuf Besle',
    rating: 5,
    dateLabel: '4 yıl önce',
    comment: '',
  },
  {
    id: 'rev-17',
    author: 'Kubra Ugur',
    rating: 5,
    dateLabel: '5 yıl önce',
    comment: '',
  },
];

export function getGaziantepOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  detail: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const minutesNow = hour * 60 + minute;

    if (weekday === 'Sun') {
      return {
        isOpen: false,
        label: 'Şu an kapalı',
        detail: 'Pazar günleri servisimiz kapalıdır (Pazartesi 08:00’de açılır).',
      };
    }

    if (weekday === 'Sat') {
      const open = minutesNow >= 8 * 60 && minutesNow < 15 * 60;
      return {
        isOpen: open,
        label: open ? 'Şu an açık' : 'Şu an kapalı',
        detail: open
          ? 'Cumartesi mesaisi 15:00’e kadar devam etmektedir.'
          : 'Cumartesi çalışma saatleri 08:00 – 15:00 arasıdır.',
      };
    }

    const open = minutesNow >= 8 * 60 && minutesNow < 18 * 60;
    return {
      isOpen: open,
      label: open ? 'Şu an açık' : 'Şu an kapalı',
      detail: open
        ? 'Hafta içi mesai 18:00’e kadar devam etmektedir.'
        : 'Hafta içi çalışma saatleri 08:00 – 18:00 arasıdır.',
    };
  } catch {
    return {
      isOpen: true,
      label: 'Çalışma saatleri',
      detail: 'Hafta içi 08:00–18:00 · Cumartesi 08:00–15:00',
    };
  }
}
