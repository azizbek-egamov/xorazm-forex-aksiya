"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, CheckCircle2, Flame, Gift, ShieldCheck, Sparkles, Timer, Zap } from "lucide-react"
import { formatPrice, PROP_SERVICE_FEE } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

type HeroOffer = {
  id: string
  tab: string
  badge: string
  title: string
  oldPrice: string
  newPrice: string
  gift: string
  scarcity: string
  isProp: boolean
}

const heroOffers: HeroOffer[] = [
  {
    id: "prop-10000",
    tab: "1+1 Prop (Hit)",
    badge: "ENG KO‘P TANLANGAN",
    title: "$10 000 Imtihonli + $10 000 Real Lite",
    oldPrice: "3 000 000+ so‘m",
    newPrice: "1 500 000 so‘m",
    gift: "🎁 $10 000 Real Lite hisob SOVG‘A ($50–$100/kun)",
    scarcity: "23 ta hisob qoldi",
    isProp: true,
  },
  {
    id: "ny-start-prop",
    tab: "4 mln + $5K Prop",
    badge: "YANGI YIL HIT KURSI",
    title: "Treyding Kursi + $5 000 Prop Hisob",
    oldPrice: "6 000 000 so‘m",
    newPrice: "4 000 000 so‘m",
    gift: "🎁 $5 000 lik Prop hisob SOVG‘A beriladi",
    scarcity: "Atigi 4 ta joy qoldi!",
    isProp: false,
  },
  {
    id: "ny-youth-50",
    tab: "21 yoshgacha -50%",
    badge: "YOSHLAR CHEGIRMASI",
    title: "50% Chegirma + $20 Real Depozit",
    oldPrice: "6 000 000 so‘m",
    newPrice: "3 000 000 so‘m",
    gift: "🎁 $20 real savdo depoziti SOVG‘A",
    scarcity: "Atigi 5 ta joy qoldi!",
    isProp: false,
  },
]

export default function PromoHero() {
  const [selectedId, setSelectedId] = useState<string>("prop-10000")
  const { openOffer, scrollToSection } = usePromo()
  const activeOffer = heroOffers.find((o) => o.id === selectedId) ?? heroOffers[0]

  return (
    <section className="candlestick-bg relative overflow-hidden bg-[#f7f7f5] pt-28 sm:pt-32">
      <div className="absolute inset-y-0 right-0 hidden w-[34%] bg-red-700 lg:block" />
      <div className="pointer-events-none absolute left-0 top-32 h-72 w-72 rounded-full bg-red-100/70 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-10 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1.06fr_.94fr] lg:gap-12 lg:px-10 lg:py-20">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-red-700 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>Yangi yil aksiyasi • 31-dekabrgacha</span>
          </div>

          <h1 className="mt-5 text-balance text-4xl font-black leading-[1.03] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-[64px]">
            Bitta to‘lov — <span className="text-red-700">ikkita natija.</span> O‘qish va kapital birgalikda!
          </h1>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
            Oddiy kunlarda alohida millionlab so‘m turadigan hisob va kurslarni yil oxirigacha{" "}
            <strong className="text-slate-950">2 barobar foyda</strong> bilan oling:
          </p>

          <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => scrollToSection("prop-promo")}
              className="rounded-2xl border border-red-200 bg-white p-3.5 text-left shadow-sm transition hover:border-red-500 hover:shadow-md"
            >
              <span className="block text-[10px] font-black uppercase tracking-wider text-red-700">1+1 Prop</span>
              <strong className="mt-0.5 block text-sm font-black text-slate-950">Imtihonli + Real Lite</strong>
              <span className="text-xs font-semibold text-slate-500">530 ming so‘mdan</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("course-promo")}
              className="rounded-2xl border border-red-200 bg-white p-3.5 text-left shadow-sm transition hover:border-red-500 hover:shadow-md"
            >
              <span className="block text-[10px] font-black uppercase tracking-wider text-red-700">Hit Paket</span>
              <strong className="mt-0.5 block text-sm font-black text-slate-950">4 mln + $5 000 Prop</strong>
              <span className="text-xs font-semibold text-slate-500">4 ta joy qoldi</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("course-promo")}
              className="rounded-2xl border border-red-200 bg-white p-3.5 text-left shadow-sm transition hover:border-red-500 hover:shadow-md"
            >
              <span className="block text-[10px] font-black uppercase tracking-wider text-red-700">≤21 Yosh</span>
              <strong className="mt-0.5 block text-sm font-black text-slate-950">3 mln + $20 Depozit</strong>
              <span className="text-xs font-semibold text-slate-500">50% chegirma</span>
            </button>
          </div>

          <div className="mt-6">
            <CountdownTimer variant="card" />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection("prop-promo")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-7 py-4 text-sm font-black text-white shadow-lg shadow-red-700/25 transition hover:-translate-y-0.5 hover:bg-red-800 sm:text-base"
            >
              <Gift className="h-5 w-5 text-amber-300" />
              <span>Barcha 1+1 narxlarni ko‘rish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("value-anchor")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-slate-900 transition hover:border-red-500 hover:text-red-700 sm:text-base"
            >
              Qancha pul tejaysiz?
            </button>
          </div>
        </div>

        <div className="relative z-10">
          <div className="overflow-hidden rounded-3xl border-2 border-red-200 bg-white shadow-2xl shadow-red-950/15">
            <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-red-700 via-red-700 to-red-800 px-6 py-4 text-white">
              <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider">
                <Zap className="h-4 w-4 text-amber-300" />
                Tezkor aksiya tanlash
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200">
                <Timer className="h-3.5 w-3.5" />
                10 daqiqada tayyor
              </span>
            </div>

            <div className="p-6 sm:p-7">
              <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5">
                {heroOffers.map((offer) => (
                  <button
                    key={offer.id}
                    type="button"
                    onClick={() => setSelectedId(offer.id)}
                    className={`rounded-xl px-2.5 py-2.5 text-xs font-black transition ${
                      selectedId === offer.id
                        ? "bg-red-700 text-white shadow-sm"
                        : "text-slate-600 hover:text-red-700"
                    }`}
                  >
                    {offer.tab}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/80 via-white to-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-widest text-red-700">
                    {activeOffer.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-0.5 text-[11px] font-black text-red-800">
                    <Flame className="h-3 w-3 animate-pulse text-red-600" />
                    {activeOffer.scarcity}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-black leading-snug text-slate-950 sm:text-2xl">
                  {activeOffer.title}
                </h2>

                <div className="mt-4 flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-black text-red-700 sm:text-4xl">{activeOffer.newPrice}</span>
                  <span className="text-sm font-bold text-slate-400 line-through">{activeOffer.oldPrice}</span>
                </div>
                {activeOffer.isProp && (
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    + {formatPrice(PROP_SERVICE_FEE)} rasmiylashtirish haqi
                  </p>
                )}

                <div className="mt-4 rounded-xl border border-red-200 bg-white px-4 py-3 text-xs font-black text-red-800 shadow-sm sm:text-sm">
                  {activeOffer.gift}
                </div>

                <button
                  type="button"
                  onClick={() => openOffer(activeOffer.id)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-4 text-base font-black text-white shadow-lg shadow-red-700/25 transition hover:-translate-y-0.5 hover:bg-red-800"
                >
                  <span>Hoziroq band qilish</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3">
                  <Image
                    src="/images/corporate/hero-sardorbek.webp"
                    alt="Sardorbek Vaisov"
                    width={48}
                    height={48}
                    className="h-11 w-11 rounded-full border-2 border-red-600 object-cover"
                  />
                  <div>
                    <strong className="block text-sm font-black text-slate-950">Sardorbek Vaisov</strong>
                    <span className="block text-xs text-slate-500">Xorazm Forex asoschisi • Urganch</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs font-bold text-slate-700">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4 text-red-700" />
                    14-sanada Payout
                  </span>
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-red-700" />
                    Real ofis
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
