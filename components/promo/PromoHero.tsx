"use client"

import Image from "next/image"
import {
  ArrowRight,
  Bot,
  Calendar,
  CheckCircle2,
  Crown,
  Gift,
  GraduationCap,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react"
import { grandFeaturesBar, siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

function FestivePineTree({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 280" fill="none" className={className} aria-hidden="true">
      {/* Golden Star Top */}
      <path
        d="M90 6L96 22H113L99.5 32L104.5 48L90 38L75.5 48L80.5 32L67 22H84L90 6Z"
        fill="#FBBF24"
      />
      <circle cx="90" cy="28" r="22" fill="#FDE68A" fillOpacity="0.22" />

      {/* Layer 1 */}
      <path d="M90 38L128 92H52L90 38Z" fill="#0F4D2A" />
      <path d="M90 38L128 92H90V38Z" fill="#0A3A1F" />
      <path d="M90 38L103 58C95 62 85 62 77 58L90 38Z" fill="#FFFFFF" fillOpacity="0.82" />

      {/* Layer 2 */}
      <path d="M90 72L146 142H34L90 72Z" fill="#14532D" />
      <path d="M90 72L146 142H90V72Z" fill="#0C3E21" />
      <path d="M56 115L70 118L64 127L48 124L56 115Z" fill="#FFFFFF" fillOpacity="0.6" />
      <path d="M124 115L132 124L116 127L110 118L124 115Z" fill="#FFFFFF" fillOpacity="0.5" />

      {/* Layer 3 */}
      <path d="M90 112L162 196H18L90 112Z" fill="#166534" />
      <path d="M90 112L162 196H90V112Z" fill="#0F4D2A" />

      {/* Layer 4 */}
      <path d="M90 156L174 248H6L90 156Z" fill="#14532D" />
      <path d="M90 156L174 248H90V156Z" fill="#0A361C" />

      {/* Trunk */}
      <rect x="78" y="248" width="24" height="26" rx="4" fill="#5C2D0C" />

      {/* Warm Fairy Lights & Ornaments */}
      <circle cx="80" cy="74" r="5" fill="#EF4444" />
      <circle cx="104" cy="82" r="4.5" fill="#FBBF24" />
      <circle cx="68" cy="118" r="5.5" fill="#FBBF24" />
      <circle cx="94" cy="112" r="4" fill="#FEF3C7" />
      <circle cx="114" cy="126" r="5.5" fill="#EF4444" />
      <circle cx="52" cy="168" r="6" fill="#EF4444" />
      <circle cx="86" cy="164" r="5" fill="#FBBF24" />
      <circle cx="122" cy="172" r="6" fill="#FBBF24" />
      <circle cx="72" cy="196" r="4" fill="#FEF3C7" />
      <circle cx="108" cy="202" r="4.5" fill="#EF4444" />
      <circle cx="42" cy="224" r="6.5" fill="#FBBF24" />
      <circle cx="78" cy="228" r="6" fill="#EF4444" />
      <circle cx="116" cy="224" r="6.5" fill="#EF4444" />
      <circle cx="144" cy="232" r="5.5" fill="#FBBF24" />

      {/* Soft Glows on fairy lights */}
      <circle cx="104" cy="82" r="11" fill="#FBBF24" fillOpacity="0.22" />
      <circle cx="68" cy="118" r="12" fill="#FBBF24" fillOpacity="0.22" />
      <circle cx="122" cy="172" r="13" fill="#FBBF24" fillOpacity="0.22" />
      <circle cx="42" cy="224" r="13" fill="#FBBF24" fillOpacity="0.22" />
    </svg>
  )
}

export default function PromoHero() {
  const { scrollToSection, openBotModal } = usePromo()

  return (
    <section className="relative overflow-hidden pb-10 pt-20 sm:pt-24">
      {/* Illuminated Festive Pine Trees Framing the Left & Right Edges */}
      <FestivePineTree className="pointer-events-none absolute -left-16 top-20 z-10 hidden h-[360px] w-[230px] opacity-90 drop-shadow-[0_0_30px_rgba(245,158,11,0.18)] 2xl:block" />
      <FestivePineTree className="pointer-events-none absolute -right-16 top-20 z-10 hidden h-[360px] w-[230px] opacity-90 drop-shadow-[0_0_30px_rgba(245,158,11,0.18)] 2xl:block" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* TOP HERO BANNER STAGE */}
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#19090d] via-[#100609] to-[#1a0a0d] p-5 shadow-2xl sm:p-8 lg:p-10">
          {/* Decorative Pine Trees inside Hero corners */}
          <FestivePineTree className="pointer-events-none absolute -bottom-10 -left-10 z-0 h-56 w-36 opacity-50 sm:h-64 sm:w-44" />
          <FestivePineTree className="pointer-events-none absolute -bottom-10 -right-8 z-0 h-56 w-36 opacity-55 sm:h-64 sm:w-44" />

          {/* Background Blended Prize Visual */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] lg:block">
            <Image
              src="/images/grand-hero-visual.jpg"
              alt="XF Grand New Year Sovg‘alar"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 62vw"
              className="object-cover object-center opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#16080b] via-[#16080b]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#100609] via-transparent to-[#100609]/40" />
          </div>

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_.85fr]">
            {/* Left Copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/45 bg-gradient-to-r from-red-950/90 to-amber-950/60 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-amber-300 shadow-lg">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>🎄 XF GRAND NEW YEAR 🎁</span>
              </div>

              <h1 className="font-display mt-4 text-4xl font-black uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-[56px]">
                <span className="gold-text block">YANGI YIL —</span>
                <span className="gold-text block">3 KATTA IMKONIYAT!</span>
              </h1>

              <p className="mt-4 max-w-xl text-sm font-semibold leading-6 text-stone-200 sm:text-base">
                O‘qish • Prop (1+1) • Katta sovg‘alar va faol o‘yin!{" "}
                <span className="text-amber-300">
                  Bos. Coin yig‘. Savdo qil. Reytingda g‘olib bo‘l. Sovg‘alar yut!
                </span>
              </p>

              {/* Hero CTAs */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openBotModal}
                  className="ruby-btn inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-black transition"
                >
                  <Send className="h-4 w-4" />
                  <span>Aksiyada qatnashish (Telegram Bot)</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("prop-promo")}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-black/50 px-5 py-3.5 text-sm font-bold text-amber-200 backdrop-blur transition hover:border-amber-400 hover:bg-amber-400/15"
                >
                  <span>1+1 Prop &amp; Kurslar</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Grand Finale Box */}
            <div className="lg:ml-auto lg:max-w-xs">
              <div className="relative mb-5 h-48 w-full overflow-hidden rounded-2xl border border-amber-400/25 lg:hidden">
                <Image
                  src="/images/grand-hero-visual.jpg"
                  alt="XF Grand New Year Sovg‘alar"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              <div className="gala-card-gold rounded-2xl p-5">
                <div className="flex items-center gap-3 border-b border-amber-400/25 pb-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                    <Calendar className="h-5 w-5" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-[0.2em] text-amber-300">
                      GRAND FINALE
                    </span>
                    <strong className="font-display block text-base font-black text-white">
                      31 DEKABR, 2026
                    </strong>
                    <span className="text-xs font-semibold text-stone-300">soat 12:00</span>
                  </div>
                </div>
                <ul className="mt-3.5 space-y-2 text-xs font-bold text-stone-200">
                  {[
                    "Real sovg‘alar (yetkazib berish)",
                    "Leaderboard g‘oliblari",
                    "Random yutuqlar (har kuni)",
                    "Jonli efirda aniqlanadi!",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 6 HORIZONTAL FEATURE PILLS */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {grandFeaturesBar.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => scrollToSection(item.target)}
              className="flex flex-col items-start rounded-xl border border-amber-400/20 bg-[#17090d]/90 px-3.5 py-2.5 text-left transition hover:border-amber-400/60 hover:bg-[#240e14]"
            >
              <span className="text-xs font-black text-amber-200">{item.title}</span>
              <span className="mt-0.5 text-[11px] font-medium text-stone-400">{item.sub}</span>
            </button>
          ))}
        </div>

        {/* 3 BIG OPPORTUNITY CARDS */}
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          {/* 01. XF Academy */}
          <div className="gala-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">
                    1
                  </span>
                  <div>
                    <h2 className="font-display flex items-center gap-1.5 text-base font-black text-white sm:text-lg">
                      <GraduationCap className="h-5 w-5 text-amber-400" />
                      XF Academy — O‘qish
                    </h2>
                    <p className="text-[11px] text-stone-400">Online + Offline • START / ZETA / PRO</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black text-white">
                  Yangi yil aksiyasi!
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <strong className="block text-xs font-black text-amber-300">4 mln + $5 000 Prop</strong>
                  <p className="mt-1 text-[11px] leading-4 text-stone-300">
                    6 mln o‘rniga 4 mln + $5 000 prop hisob sovg‘a
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3">
                  <strong className="block text-xs font-black text-amber-300">21 yoshgacha -50%</strong>
                  <p className="mt-1 text-[11px] leading-4 text-stone-300">
                    3 mln so‘m + $20 real depozit sovg‘a 🎁
                  </p>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/20 bg-amber-400/5 px-3 py-2 text-xs">
                <span className="font-bold text-stone-300">Kurslar:</span>
                <span className="font-black tracking-wide text-amber-300">START | ZETA | PRO</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("course-promo")}
              className="gold-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-black transition"
            >
              <span>Kurslarni ko‘rish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 02. PROPTRADING.UZ — 1+1 */}
          <div className="gala-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">
                    2
                  </span>
                  <div>
                    <h2 className="font-display flex items-center gap-1.5 text-base font-black text-white sm:text-lg">
                      <TrendingUp className="h-5 w-5 text-amber-400" />
                      PROPTRADING.UZ — 1+1
                    </h2>
                    <p className="text-[11px] text-stone-400">Haqiqiy treyderlar uchun katta kapital!</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-black text-white">
                  1+1 Aksiya!
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 rounded-xl border border-white/15 bg-black/40 p-3 text-center">
                  <strong className="block text-xs font-black text-white">1 ta Imtihonli</strong>
                  <span className="text-[11px] text-stone-300">hisob sotib oling</span>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-black text-white shadow">
                  +
                </span>
                <div className="flex-1 rounded-xl border border-amber-400/45 bg-amber-400/10 p-3 text-center">
                  <strong className="flex items-center justify-center gap-1 text-xs font-black text-amber-300">
                    <Crown className="h-3.5 w-3.5" />1 ta Real Lite
                  </strong>
                  <span className="text-[11px] font-extrabold text-amber-200">BEPUL SOVG‘A!</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px] font-semibold text-stone-300">
                <div className="rounded-lg bg-white/5 px-2 py-1.5">$2.5K – $100K</div>
                <div className="rounded-lg bg-white/5 px-2 py-1.5">10 daqiqada</div>
                <div className="rounded-lg bg-white/5 px-2 py-1.5">14-sana Payout</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("prop-promo")}
              className="gold-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-black transition"
            >
              <span>Prop aksiyasida qatnashish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 03. XF Grand New Year */}
          <div className="gala-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">
                    3
                  </span>
                  <div>
                    <h2 className="font-display flex items-center gap-1.5 text-base font-black text-white sm:text-lg">
                      <Gift className="h-5 w-5 text-amber-400" />
                      XF Grand New Year
                    </h2>
                    <p className="text-[11px] text-stone-400">Tapalka • Faollik • Leaderboard • Random</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-amber-400/50 bg-amber-400/15 px-2.5 py-1 text-[10px] font-black text-amber-300">
                  Bot tez kunda
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-xs font-bold text-stone-200">
                {[
                  "Tap qilib Coin yig‘ing & Daily Tickets oling",
                  "Do‘stlaringizni taklif qiling (Referral)",
                  "Alpari Corner hamkorlik moduli & Trading reyting",
                  "Kunlik Random va 31-dekabr sovg‘alarini yuting!",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={openBotModal}
              className="gold-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-black transition"
            >
              <span>Aksiyada ishtirok etish (Bot)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* COUNTDOWN + HONEST BOT LAUNCH CARD (No fake live stats!) */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[.95fr_1.45fr]">
          <CountdownTimer variant="gala" />

          <div className="gala-card-gold flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
                <Bot className="h-6 w-6" />
              </span>
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-amber-300">
                  Hozircha ishlab chiqilmoqda
                </span>
                <h3 className="font-display mt-1.5 text-base font-black text-white sm:text-lg">
                  Grand New Year Telegram Bot tez kunda ishga tushadi!
                </h3>
                <p className="mt-1 text-xs leading-5 text-stone-300">
                  Bot ochilishi bilan jonli statistika, biletlar va reyting avtomatik ishga tushadi. E’lonni o‘tkazib
                  yubormaslik uchun kanalimizga qo‘shiling.
                </p>
              </div>
            </div>

            <a
              href={siteContacts.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="ruby-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-black transition"
            >
              <Send className="h-3.5 w-3.5" />
              <span>@thexorazmforex</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
