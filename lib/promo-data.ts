export const PROMO_END_ISO = "2026-12-31T12:00:00+05:00"
export const PROP_SERVICE_FEE = 200_000

export const grandNewYearStats = [
  { value: "5 248", label: "Ishtirokchilar", key: "users" },
  { value: "12.6 mln", label: "Yig‘ilgan Coin", key: "coins" },
  { value: "48 320", label: "Biletlar", key: "tickets" },
  { value: "13.4 mlrd so‘m", label: "Savdo aylanmasi", key: "volume" },
] as const

export const grandPrizes = [
  { title: 'Smart TV 55"', count: "1 ta", tag: "Grand Prize", icon: "tv" },
  { title: 'Mini TV 32"', count: "3 ta", tag: "Top sovg‘a", icon: "tv-sm" },
  { title: "Smartfon", count: "5 ta", tag: "Flagman", icon: "phone" },
  { title: "Smartwatch", count: "10 ta", tag: "Aksessuar", icon: "watch" },
  { title: "Naushnik", count: "10 ta", tag: "Audio", icon: "headphones" },
  { title: "Prop hisob (1+1)", count: "20 ta", tag: "Kapital", icon: "prop" },
  { title: "XF Academy kurslari", count: "50 ta", tag: "Ta’lim", icon: "academy" },
] as const

export const grandFeaturesBar = [
  { title: "Tap & Earn", sub: "Coin yig‘ing", target: "grand-new-year" },
  { title: "Har kunlik bilet", sub: "Daily Tickets", target: "grand-new-year" },
  { title: "Reytinglar", sub: "Trading & Referral", target: "rankings" },
  { title: "Alpari Corner", sub: "Hamkorlik moduli", target: "brokers" },
  { title: "Do‘st taklif qiling", sub: "Referral bonus", target: "grand-new-year" },
  { title: "Kunlik Giveaway", sub: "Random yutuqlar", target: "prizes" },
  { title: "31-dekabr Finale", sub: "Real sovg‘alar", target: "prizes" },
] as const

export const academyTracks = [
  { name: "START", mode: "Offline / Online", note: "0 dan tizimli baza va risk menejment" },
  { name: "ZETA", mode: "To‘liq paket", note: "START + PRO modul + robotlar + $100 depozit" },
  { name: "PRO", mode: "Individual", note: "Katta ustoz bilan yakkama-yakka + $500 depozit" },
] as const

export const tradingLeaderboard = [
  { rank: 1, name: "Sultonbek R.", score: "42 850 Coin", reward: 'Smart TV 55" nomzod' },
  { rank: 2, name: "Javohir M.", score: "38 410 Coin", reward: "Smartfon nomzod" },
  { rank: 3, name: "Sherzod K.", score: "34 900 Coin", reward: "Smartfon nomzod" },
  { rank: 4, name: "Durdona A.", score: "29 120 Coin", reward: "Prop 1+1 nomzod" },
  { rank: 5, name: "Azizbek T.", score: "25 640 Coin", reward: "Smartwatch nomzod" },
] as const

export const referralLeaderboard = [
  { rank: 1, name: "Quvondiq S.", invites: "148 do‘st", tickets: "296 bilet" },
  { rank: 2, name: "Dilshod X.", invites: "119 do‘st", tickets: "238 bilet" },
  { rank: 3, name: "Ruxshona B.", invites: "94 do‘st", tickets: "188 bilet" },
  { rank: 4, name: "Farrux O.", invites: "81 do‘st", tickets: "162 bilet" },
  { rank: 5, name: "Timur N.", invites: "73 do‘st", tickets: "146 bilet" },
] as const

export type CoursePromo = {
  id: string
  badge: string
  title: string
  subtitle: string
  originalPrice: number
  promoPrice: number
  savedAmount: number
  discountLabel: string
  giftTitle: string
  giftDetail: string
  seatsLeft: number
  totalSeats: number
  duration: string
  format: string
  requireAgeCheck?: boolean
  featured?: boolean
  features: string[]
}

export type PropOnePlusOneTier = {
  id: string
  capital: string
  numericCapital: number
  price: number
  regularCombinedValue: number
  giftAmount: string
  dailyProfitRange: string
  paybackDays: string
  stockLeft: number
  totalStock: number
  urgencyTag?: string
  featured?: boolean
}

export const holidayCourses: CoursePromo[] = [
  {
    id: "ny-start-prop",
    badge: "YANGI YIL HIT TAKLIFI",
    title: "TREYDING KURSI + $5 000 PROP",
    subtitle: "0 dan professional ta’lim va birdaniga $5 000 kapital bilan savdo boshlang",
    originalPrice: 6_000_000,
    promoPrice: 4_000_000,
    savedAmount: 2_950_000,
    discountLabel: "-2 MLN CHEGIRMA + $5 000 PROP",
    giftTitle: "$5 000 lik PROP HISOB SOVG‘A",
    giftDetail: "Oddiy narxi 6 mln so‘m bo‘lgan kurs endi 4 mln so‘m + $5 000 prop hisob bepul beriladi",
    seatsLeft: 4,
    totalSeats: 15,
    duration: "1,5 oy",
    format: "Oflayn / Onlayn",
    featured: true,
    features: [
      "0 dan bozor strukturasi va texnik tahlil",
      "Qat’iy risk menejment va savdo psixologiyasi",
      "Ustoz nazoratida jonli amaliy savdolar",
      "🎁 $5 000 lik Prop hisob mutlaqo SOVG‘A",
    ],
  },
  {
    id: "ny-youth-50",
    badge: "21 YOSHGACHA • 50% CHEGIRMA",
    title: "YOSHLAR PAKETI + $20 DEPOZIT",
    subtitle: "21 yoshgacha bo‘lganlar uchun yarim narxda o‘qish va real savdo depoziti",
    originalPrice: 6_000_000,
    promoPrice: 3_000_000,
    savedAmount: 3_000_000,
    discountLabel: "50% CHEGIRMA + $20 DEPOZIT",
    giftTitle: "$20 REAL SAVDO DEPOZITI SOVG‘A",
    giftDetail: "Kurs to‘lovi 50% arzon (3 mln so‘m) va amaliyot uchun $20 real hisobga tashlab beriladi",
    seatsLeft: 5,
    totalSeats: 15,
    duration: "1,5 oy",
    format: "21 yoshgacha",
    requireAgeCheck: true,
    features: [
      "6 000 000 so‘m o‘rniga atigi 3 000 000 so‘m",
      "21 yoshgacha ekanligi pasport/ID orqali tasdiqlanadi",
      "To‘liq amaliy darslar va uy vazifalari tahlili",
      "🎁 Real bozorda boshlash uchun $20 depozit SOVG‘A",
    ],
  },
]

export const propOnePlusOneTiers: PropOnePlusOneTier[] = [
  {
    id: "prop-2500",
    capital: "$2 500",
    numericCapital: 2500,
    price: 530_000,
    regularCombinedValue: 1_300_000,
    giftAmount: "$2 500",
    dailyProfitRange: "$10 – $20 / kun",
    paybackDays: "3–4 kunda o‘zini oqlaydi",
    stockLeft: 17,
    totalStock: 40,
  },
  {
    id: "prop-5000",
    capital: "$5 000",
    numericCapital: 5000,
    price: 950_000,
    regularCombinedValue: 1_800_000,
    giftAmount: "$5 000",
    dailyProfitRange: "$20 – $50 / kun",
    paybackDays: "2–4 kunda o‘zini oqlaydi",
    stockLeft: 6,
    totalStock: 30,
    urgencyTag: "Atigi 6 ta qoldi!",
    featured: true,
  },
  {
    id: "prop-10000",
    capital: "$10 000",
    numericCapital: 10000,
    price: 1_500_000,
    regularCombinedValue: 3_000_000,
    giftAmount: "$10 000",
    dailyProfitRange: "$50 – $100 / kun",
    paybackDays: "2–3 kunda o‘zini oqlaydi",
    stockLeft: 23,
    totalStock: 45,
    urgencyTag: "Eng ko‘p tanlangan",
    featured: true,
  },
  {
    id: "prop-25000",
    capital: "$25 000",
    numericCapital: 25000,
    price: 2_200_000,
    regularCombinedValue: 5_600_000,
    giftAmount: "$25 000",
    dailyProfitRange: "$50 – $200 / kun",
    paybackDays: "1–3 kunda o‘zini oqlaydi",
    stockLeft: 9,
    totalStock: 30,
    urgencyTag: "Kam qoldi!",
  },
  {
    id: "prop-50000",
    capital: "$50 000",
    numericCapital: 50000,
    price: 3_300_000,
    regularCombinedValue: 9_500_000,
    giftAmount: "$50 000",
    dailyProfitRange: "$300 / kun",
    paybackDays: "1 kunda o‘zini oqlaydi",
    stockLeft: 45,
    totalStock: 60,
  },
  {
    id: "prop-100000",
    capital: "$100 000",
    numericCapital: 100000,
    price: 5_400_000,
    regularCombinedValue: 16_000_000,
    giftAmount: "$100 000",
    dailyProfitRange: "$600 / kun",
    paybackDays: "1 kunda o‘zini oqlaydi",
    stockLeft: 3,
    totalStock: 20,
    urgencyTag: "Oxirgi 3 ta!",
  },
]

export const challengeRules = [
  { metric: "4%", label: "Kunlik minus limiti" },
  { metric: "6%", label: "Umumiy minus limiti" },
  { metric: "10%", label: "Daromad (REAL hisobga o‘tish)" },
]

export const realLiteRules = [
  { metric: "3%", label: "Kunlik minus limiti" },
  { metric: "5%", label: "Umumiy minus limiti" },
  { metric: "1%", label: "Aktiv savdo davomida minusga kirmaslik" },
]

export const liveActivityFeed = [
  { name: "Sultonbek", action: "1+1 Prop ($10 000 + $10 000) band qildi", time: "2 daqiqa oldin" },
  { name: "Durdona", action: "4 mln + $5 000 Prop aksiyasiga yozildi", time: "4 daqiqa oldin" },
  { name: "Azizbek", action: "21 yoshgacha 50% chegirma (3 mln) oldi", time: "6 daqiqa oldin" },
  { name: "Javohir", action: "1+1 Prop ($5 000 + $5 000) sotib oldi", time: "9 daqiqa oldin" },
  { name: "Xusan", action: "1+1 Prop ($25 000 + $25 000) rasmiylashtirdi", time: "12 daqiqa oldin" },
  { name: "Sherzod", action: "1+1 Prop ($100 000 + $100 000) band qildi", time: "15 daqiqa oldin" },
]

export const formatPrice = (value: number) =>
  `${String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`

export type DeepLinkProduct = {
  id: string
  sectionId: "prop-promo" | "course-promo"
  kind: "course" | "prop"
  title: string
  subtitle?: string
  giftText: string
  price: number
  serviceFee?: number
  requireAgeCheck?: boolean
}

export function getOfferById(id: string): DeepLinkProduct | null {
  const course = holidayCourses.find((c) => c.id === id)
  if (course) {
    return {
      id: course.id,
      sectionId: "course-promo",
      kind: "course",
      title: course.title,
      subtitle: `${course.duration} • ${course.format}`,
      giftText: course.giftTitle,
      price: course.promoPrice,
      requireAgeCheck: course.requireAgeCheck,
    }
  }

  const tier = propOnePlusOneTiers.find((t) => t.id === id)
  if (tier) {
    return {
      id: tier.id,
      sectionId: "prop-promo",
      kind: "prop",
      title: `1+1 PROP AKSIYA — ${tier.capital}`,
      subtitle: `${tier.capital} Imtihonli + ${tier.giftAmount} Real Lite sovg‘a`,
      giftText: `${tier.giftAmount} REAL LITE hisob SOVG‘A (kunlik ${tier.dailyProfitRange})`,
      price: tier.price,
      serviceFee: PROP_SERVICE_FEE,
    }
  }

  return null
}

export const siteContacts = {
  officePhones: [
    { number: "+998 97 560 06 00", raw: "+998975600600", label: "Ofis / O‘quv masalalari" },
    { number: "+998 55 601 29 18", raw: "+998556012918", label: "Ofis / O‘quv masalalari" },
  ],
  propManagerPhone: {
    number: "+998 87 460 06 00",
    raw: "+998874600600",
    label: "PROP MENEDJER",
    note: "1+1 Prop aksiyasi va 10 daqiqada rasmiylashtirish",
  },
  telegramChannel: "https://t.me/thexorazmforex",
  telegramAdmin: "https://t.me/iamvaisov",
  instagram: "https://instagram.com/xorazmforex.uz",
  youtube: "https://youtube.com/@vaisovs",
  address: "Urganch shahri, A. Qodiriy ko‘chasi, 11-uy",
  workHours: "Dushanba–Shanba, 09:00–19:00",
  googleMapsIframe:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d1522.2928723424325!2d60.63995473338329!3d41.549629518668034!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc91f3161d24d%3A0x8e2c995863977411!2sXORAZM%20FOREX%20-%20TREYDING%20AKADEMIYASI!5e1!3m2!1sen!2sus!4v1794642382135!5m2!1sen!2sus",
}
