"use client"

import Image from "next/image"
import { ArrowRight, Bot, Crown, Flame, Gift, GraduationCap, Sparkles, TrendingUp } from "lucide-react"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"
import Reveal from "./Reveal"

export default function PromoHero() {
  const { scrollToSection, openOffer, openBotModal } = usePromo()

  return (
    <section id="top" className="relative overflow-hidden pb-6 pt-20 sm:pb-8 sm:pt-24">
      {/* Photorealistic Grounded Festive Pine Trees Left & Right */}
      <div
        className="pointer-events-none fixed -bottom-16 left-0 z-[1] h-[62vh] w-40 select-none opacity-40 blur-[1.5px] mix-blend-lighten sm:h-[70vh] sm:w-48 lg:-bottom-20 lg:h-[82vh] lg:w-56 lg:opacity-85 lg:blur-0 xl:w-64 2xl:w-72"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 45%, transparent 98%), linear-gradient(to top, black 75%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, black 45%, transparent 98%), linear-gradient(to top, black 75%, transparent 100%)",
          maskComposite: "intersect",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/pine-frame.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 192px, 288px"
          className="object-cover object-left-bottom"
        />
      </div>

      <div
        className="pointer-events-none fixed -bottom-16 right-0 z-[1] h-[62vh] w-40 -scale-x-100 select-none opacity-40 blur-[1.5px] mix-blend-lighten sm:h-[70vh] sm:w-48 lg:-bottom-20 lg:h-[82vh] lg:w-56 lg:opacity-85 lg:blur-0 xl:w-64 2xl:w-72"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 45%, transparent 98%), linear-gradient(to top, black 75%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to right, black 45%, transparent 98%), linear-gradient(to top, black 75%, transparent 100%)",
          maskComposite: "intersect",
        }}
        aria-hidden="true"
      >
        <Image
          src="/images/pine-frame.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 192px, 288px"
          className="object-cover object-left-bottom"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* COMPACT TOP BANNER: HEADLINE + COUNTDOWN */}
        <Reveal immediate delay={40} variant="zoom">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/25 bg-gradient-to-br from-[#19090d] via-[#100609] to-[#1a0a0d] p-5 shadow-2xl sm:p-7">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[46%] lg:block">
            <Image
              src="/images/grand-hero-visual.jpg"
              alt="Xorazm Forex Yangi Yil Aksiyasi"
              fill
              priority
              sizes="46vw"
              className="object-cover object-center opacity-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#16080b] via-[#16080b]/75 to-transparent" />
          </div>

          <div className="relative z-10 grid items-center gap-5 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/45 bg-red-950/80 px-3.5 py-1 text-[11px] font-black uppercase tracking-[0.18em] text-amber-300">
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>🎄 Yangi Yil Aksiyasi • 31-dekabrgacha</span>
              </div>

              <h1 className="font-display mt-3 text-3xl font-black uppercase leading-[1.04] tracking-tight sm:text-5xl">
                <span className="gold-text">1+1 PROP</span>{" "}
                <span className="text-white">VA SOVG‘ALI KURSLAR</span>
              </h1>

              <p className="mt-2.5 text-sm font-semibold text-stone-300 sm:text-base">
                O‘qishga chegirma + bepul Prop hisob yoki 1 ta Prop olib 2-hisobni sovg‘aga oling.
              </p>
            </div>

            <div className="lg:ml-auto lg:w-full lg:max-w-md">
              <CountdownTimer variant="gala" />
            </div>
          </div>
        </div>
        </Reveal>

        {/* INSTANT JUMP PROMO CARDS — VISIBLE RIGHT ON ENTRY */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          {/* 1. O'qish 4 mln + $5 000 Prop */}
          <Reveal immediate delay={140} className="h-full">
          <div className="gala-card flex h-full flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-black text-amber-300">
                  <GraduationCap className="h-3.5 w-3.5" />
                  O‘QISH • HIT
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-black text-white">
                  <Flame className="h-3 w-3 text-amber-300" />4 joy qoldi
                </span>
              </div>

              <h2 className="font-display mt-3 text-xl font-black text-white">
                Kurs + <span className="text-amber-300">$5 000 Prop</span>
              </h2>
              <p className="mt-1 text-xs font-bold text-stone-300">
                <span className="text-lg font-black text-amber-300">4 000 000 so‘m</span>{" "}
                <span className="text-stone-500 line-through">6 mln</span> • $5 000 hisob sovg‘a 🎁
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => openOffer("ny-start-prop")}
                className="gold-btn flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition sm:text-sm"
              >
                <span>Joy band qilish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("course-promo")}
                className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-stone-200 transition hover:border-amber-400/50 hover:text-white"
              >
                Batafsil
              </button>
            </div>
          </div>
          </Reveal>

          {/* 2. 21 yoshgacha -50% */}
          <Reveal immediate delay={230} className="h-full">
          <div className="gala-card flex h-full flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-black text-amber-300">
                  <Gift className="h-3.5 w-3.5" />
                  21 YOSHGACHA • -50%
                </span>
                <span className="rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-black text-white">
                  5 joy qoldi
                </span>
              </div>

              <h2 className="font-display mt-3 text-xl font-black text-white">
                Yoshlar + <span className="text-amber-300">$20 Depozit</span>
              </h2>
              <p className="mt-1 text-xs font-bold text-stone-300">
                <span className="text-lg font-black text-amber-300">3 000 000 so‘m</span>{" "}
                <span className="text-stone-500 line-through">6 mln</span> • $20 real hisobga 🎁
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => openOffer("ny-youth-50")}
                className="gold-btn flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition sm:text-sm"
              >
                <span>Joy band qilish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("course-promo")}
                className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-bold text-stone-200 transition hover:border-amber-400/50 hover:text-white"
              >
                Batafsil
              </button>
            </div>
          </div>
          </Reveal>

          {/* 3. Prop 1+1 */}
          <Reveal immediate delay={320} className="h-full">
          <div className="gala-card-gold flex h-full flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-black text-white">
                  <TrendingUp className="h-3.5 w-3.5" />
                  PROPTRADING • 1+1
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-black text-stone-950">
                  <Crown className="h-3 w-3" />
                  REAL LITE SOVG‘A
                </span>
              </div>

              <h2 className="font-display mt-3 text-xl font-black text-white">
                1 ta oling — <span className="text-amber-300">2-si BEPUL!</span>
              </h2>
              <p className="mt-1 text-xs font-bold text-stone-200">
                $2 500 – $100 000 • <span className="text-amber-300">530 000 so‘mdan</span> • 10 daqiqada
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("prop-promo")}
              className="ruby-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition sm:text-sm"
            >
              <span>1+1 Narxlarni ko‘rish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          </Reveal>
        </div>

        {/* QUIET 1-LINE SECONDARY STRIP FOR UPCOMING GIVEAWAY BOT */}
        <Reveal immediate delay={400}>
        <div className="mt-3 flex flex-col items-start justify-between gap-2 rounded-2xl border border-white/10 bg-[#14070b]/85 px-4 py-2.5 text-xs sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-stone-300">
            <Bot className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              <strong className="text-white">Sovg‘ali Telegram Bot</strong> — hozircha ishlab chiqilmoqda (31-dekabr
              Grand Finale)
            </span>
          </div>
          <button
            type="button"
            onClick={openBotModal}
            className="inline-flex shrink-0 items-center gap-1 font-bold text-amber-300 transition hover:text-amber-200"
          >
            <span>Xabardor bo‘lish</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
        </Reveal>
      </div>
    </section>
  )
}
