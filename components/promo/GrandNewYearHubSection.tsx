"use client"

import {
  ArrowRight,
  Bot,
  Coins,
  Gift,
  Handshake,
  Send,
  Sparkles,
  Ticket,
  Trophy,
  Truck,
  Users,
} from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

const gameModules = [
  { icon: Coins, title: "Tap & Earn • COIN", desc: "Har kunlik faollik va tap orqali COIN yig‘ib boring." },
  { icon: Ticket, title: "Daily Tickets", desc: "Har kuni kirib bepul bilet oling va yutuq imkoniyatini oshiring." },
  { icon: Users, title: "Referral tizimi", desc: "Do‘stlarni taklif qiling va har biri uchun qo‘shimcha bilet oling." },
  { icon: Gift, title: "Random Daily Giveaway", desc: "Har kuni tasodifiy ishtirokchilar orasida sovg‘alar o‘ynaladi." },
  { icon: Trophy, title: "31-dekabr Grand Finale", desc: "Katta final jonli efirda o‘tkazilib, g‘oliblar aniqlanadi." },
  { icon: Truck, title: "Real yetkazib berish", desc: "Yutilgan barcha real sovg‘alar manzilingizgacha yetkaziladi." },
]

export default function GrandNewYearHubSection() {
  const { openBotModal } = usePromo()

  return (
    <section id="grand-new-year" className="relative z-10 scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-3xl p-2 sm:p-4">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
                <Sparkles className="h-4 w-4" />
                03. XF Grand New Year — Traffic &amp; Giveaway
              </span>
              <SectionShareButton sectionId="grand-new-year" />
            </div>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Telegram Botda qatnashing va <span className="gold-text">real sovg‘alar yuting</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={openBotModal}
            className="ruby-btn inline-flex w-fit items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-black transition"
          >
            <Send className="h-4 w-4" />
            <span>Telegram Botga o‘tish</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* 6 Core Game Mechanics */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gameModules.map((mod) => {
            const Icon = mod.icon
            return (
              <div key={mod.title} className="gala-card rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/10 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <strong className="font-display text-base font-black text-white">{mod.title}</strong>
                </div>
                <p className="mt-3 text-xs leading-5 text-stone-300">{mod.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Alpari Corner Partner Module + Honest Bot Leaderboard Notice */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Alpari Corner — Hamkorlik moduli */}
          <div id="brokers" className="gala-card-gold scroll-mt-24 flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
                  <Handshake className="h-3.5 w-3.5" />
                  Hamkorlik moduli
                </span>
                <SectionShareButton sectionId="brokers" />
              </div>

              <h3 className="font-display mt-4 text-2xl font-black text-white">Alpari Corner</h3>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                <strong className="text-amber-300">Alpari Corner</strong> — XF Grand New Year ichidagi hamkorlik moduli
                bo‘lib (mustaqil mahsulot emas), brokerdagi savdo faolligingizni{" "}
                <strong className="text-white">Trading Leaderboard</strong> ballari va{" "}
                <strong className="text-white">Grand Finale biletlariga</strong> aylantiradi.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="block text-xs font-black text-amber-300">Savdo aylanmasi bonusi</strong>
                  <span className="mt-1 block text-xs text-stone-300">
                    Brokerdagi savdolar reyting ballarini oshiradi
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="block text-xs font-black text-amber-300">Qo‘shimcha biletlar</strong>
                  <span className="mt-1 block text-xs text-stone-300">
                    31-dekabr Grand Finale uchun ko‘proq imkoniyat
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={openBotModal}
              className="gold-btn mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black transition"
            >
              <span>Alpari Corner’ga bot orqali ulanish</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Honest Leaderboard Info (No fake rankings before bot launch!) */}
          <div className="gala-card flex flex-col justify-between rounded-3xl p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-600/20 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
                  <Bot className="h-3.5 w-3.5" />
                  Bot ishga tushgach ochiladi
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-black text-white">
                Trading &amp; Referral Reytinglar
              </h3>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                Reyting jadvali sun’iy raqamlar bilan emas, Telegram bot ishga tushgandan so‘ng faqat real ishtirokchilar
                faolligi asosida jonli shakllantiriladi:
              </p>

              <div className="mt-5 space-y-2.5 text-xs text-stone-200">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="text-amber-300">Trading Leaderboard:</strong> Alpari Corner va prop savdo
                  natijalari bo‘yicha eng faol treyderlar.
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="text-amber-300">Referral Leaderboard:</strong> Eng ko‘p do‘st taklif qilgan va
                  bilet yig‘gan ishtirokchilar.
                </div>
              </div>
            </div>

            <a
              href={siteContacts.telegramChannel}
              target="_blank"
              rel="noreferrer"
              className="ruby-btn mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-black transition"
            >
              <Send className="h-4 w-4" />
              <span>Bot ochilishini @thexorazmforex kanalida kuzatish</span>
            </a>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
