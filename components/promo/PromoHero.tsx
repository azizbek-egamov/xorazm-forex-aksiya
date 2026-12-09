"use client"

import { useState } from "react"
import { ArrowRight, Bot, Gift, GraduationCap, Send, Sparkles, TrendingUp, X } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

function ChristmasTreeSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" fill="none" className={className} aria-hidden="true">
      {/* Star */}
      <path
        d="M60 4L63.8 14.5H75L66 21L69.4 31.5L60 25L50.6 31.5L54 21L45 14.5H56.2L60 4Z"
        fill="#F59E0B"
      />
      {/* Top Tier */}
      <path d="M60 24L84 58H36L60 24Z" fill="#B91C1C" />
      {/* Middle Tier */}
      <path d="M60 46L96 90H24L60 46Z" fill="#DC2626" />
      {/* Bottom Tier */}
      <path d="M60 72L108 124H12L60 72Z" fill="#991B1B" />
      {/* Trunk */}
      <rect x="52" y="124" width="16" height="20" rx="3" fill="#78350F" />
      {/* Ornaments */}
      <circle cx="54" cy="48" r="3.5" fill="#FDE68A" />
      <circle cx="68" cy="72" r="4" fill="#FBBF24" />
      <circle cx="46" cy="80" r="3.5" fill="#FFFFFF" />
      <circle cx="76" cy="108" r="4.5" fill="#FDE68A" />
      <circle cx="40" cy="110" r="4" fill="#FBBF24" />
      <circle cx="60" cy="102" r="3.5" fill="#FFFFFF" />
    </svg>
  )
}

function GiftBoxSvg({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      {/* Box body */}
      <rect x="14" y="38" width="72" height="52" rx="10" fill="#B91C1C" />
      {/* Lid */}
      <rect x="8" y="26" width="84" height="16" rx="6" fill="#DC2626" />
      {/* Vertical Ribbon */}
      <rect x="44" y="26" width="12" height="64" fill="#FBBF24" />
      {/* Horizontal Ribbon */}
      <rect x="14" y="58" width="72" height="10" fill="#FBBF24" />
      {/* Bow */}
      <path
        d="M50 26C41 12 24 14 28 26H50ZM50 26C59 12 76 14 72 26H50Z"
        fill="#F59E0B"
      />
    </svg>
  )
}

export default function PromoHero() {
  const { scrollToSection } = usePromo()
  const [botModalOpen, setBotModalOpen] = useState(false)

  return (
    <section className="candlestick-bg relative overflow-hidden bg-gradient-to-b from-red-50/70 via-white to-[#f7f7f5] pb-16 pt-28 sm:pb-20 sm:pt-36">
      {/* Festive Decorative Trees & Gifts (Responsive, clean) */}
      <ChristmasTreeSvg className="pointer-events-none absolute -left-8 bottom-4 hidden h-44 w-36 opacity-90 lg:block xl:left-6 xl:h-52 xl:w-44" />
      <GiftBoxSvg className="pointer-events-none absolute left-28 bottom-4 hidden h-20 w-20 -rotate-6 opacity-95 xl:block" />

      <ChristmasTreeSvg className="pointer-events-none absolute -right-8 bottom-4 hidden h-44 w-36 opacity-90 lg:block xl:right-6 xl:h-52 xl:w-44" />
      <GiftBoxSvg className="pointer-events-none absolute right-28 bottom-4 hidden h-20 w-20 rotate-6 opacity-95 xl:block" />

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        {/* Top Festive Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-white px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-red-700 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>🎄 Yangi Yil Aksiyasi • 31-dekabrgacha 🎁</span>
        </div>

        {/* Main Headline */}
        <h1 className="mt-5 text-balance text-4xl font-black leading-[1.04] tracking-[-0.04em] text-slate-950 sm:text-6xl">
          Yangi yilda <span className="text-red-700">2x imkoniyat</span> va sovg‘alar!
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
          Kerakli yo‘nalishni tanlang: kurslarda <strong className="text-slate-950">$5 000 prop</strong> yoki{" "}
          <strong className="text-slate-950">50% chegirma + $20 depozit</strong>, prop hisoblarda esa{" "}
          <strong className="text-red-700">1+1 sovg‘a</strong>!
        </p>

        {/* Mobile mini tree + gift icons */}
        <div className="mt-4 flex items-center justify-center gap-4 lg:hidden">
          <ChristmasTreeSvg className="h-14 w-12" />
          <GiftBoxSvg className="h-12 w-12" />
          <ChristmasTreeSvg className="h-14 w-12" />
        </div>

        {/* Schetchik (Countdown) */}
        <div className="mx-auto mt-7 max-w-lg">
          <CountdownTimer variant="card" />
        </div>

        {/* EXACT 3 MAIN BUTTONS */}
        <div className="mx-auto mt-8 grid max-w-3xl gap-3.5 sm:grid-cols-3">
          {/* 1. O'rganish */}
          <button
            type="button"
            onClick={() => scrollToSection("course-promo")}
            className="group flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-red-200 bg-white px-5 py-5 text-slate-950 shadow-md transition hover:-translate-y-1 hover:border-red-600 hover:shadow-xl"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 transition group-hover:bg-red-700 group-hover:text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
            <strong className="text-base font-black">O‘rganish</strong>
            <span className="text-xs font-semibold text-slate-500">4 mln + $5K • 3 mln + $20</span>
          </button>

          {/* 2. Prop hisob olish */}
          <button
            type="button"
            onClick={() => scrollToSection("prop-promo")}
            className="group flex flex-col items-center justify-center gap-2 rounded-2xl bg-gradient-to-br from-red-700 to-red-800 px-5 py-5 text-white shadow-xl shadow-red-700/25 transition hover:-translate-y-1 hover:from-red-800 hover:to-red-900"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-amber-300">
              <TrendingUp className="h-6 w-6" />
            </span>
            <strong className="text-base font-black">Prop hisob olish</strong>
            <span className="text-xs font-semibold text-red-100">1+1 Aksiya • Real Lite sovg‘a</span>
          </button>

          {/* 3. Yangi yil sovg'asini yutib olish -> Telegram bot (ishlab chiqilmoqda) */}
          <button
            type="button"
            onClick={() => setBotModalOpen(true)}
            className="group relative flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-white px-5 py-5 text-slate-950 shadow-md transition hover:-translate-y-1 hover:border-amber-500 hover:shadow-xl"
          >
            <span className="absolute -top-2.5 right-3 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black uppercase text-slate-950 shadow-sm">
              Ishlab chiqilmoqda
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-red-700 transition group-hover:bg-amber-400 group-hover:text-slate-950">
              <Gift className="h-6 w-6" />
            </span>
            <strong className="text-sm font-black leading-tight sm:text-base">
              Yangi yil sovg‘asini yutib olish »
            </strong>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Bot className="h-3.5 w-3.5 text-red-700" />
              Telegram bot orqali
            </span>
          </button>
        </div>
      </div>

      {/* Telegram Bot "Hozircha ishlab chiqilmoqda" Modal */}
      {botModalOpen && (
        <div
          className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onMouseDown={(event) => event.target === event.currentTarget && setBotModalOpen(false)}
        >
          <div className="modal-card w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setBotModalOpen(false)}
                aria-label="Yopish"
                className="rounded-full border border-slate-200 p-2 text-slate-500 hover:bg-red-50 hover:text-red-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-700">
              <Bot className="h-8 w-8" />
            </div>
            <span className="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-black uppercase text-amber-900">
              Hozircha ishlab chiqilmoqda
            </span>
            <h2 className="mt-3 text-xl font-black text-slate-950">
              Yangi yil sovg‘a Telegram boti tez kunda ishga tushadi! 🎁
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Bot ishga tushishi bilan birinchilardan bo‘lib xabardor bo‘lish uchun rasmiy Telegram kanalimizga obuna
              bo‘ling.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={siteContacts.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3.5 text-sm font-black text-white transition hover:bg-red-800"
              >
                <Send className="h-4 w-4" />
                <span>@thexorazmforex kanaliga o‘tish</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setBotModalOpen(false)}
                className="rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
