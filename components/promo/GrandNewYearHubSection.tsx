"use client"

import { useState } from "react"
import {
  ArrowRight,
  Award,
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
import { referralLeaderboard, tradingLeaderboard } from "@/lib/promo-data"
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
  const [boardTab, setBoardTab] = useState<"trading" | "referral">("trading")
  const { openBotModal } = usePromo()

  return (
    <section id="grand-new-year" className="scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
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
              O‘ynang, reytingga kiring va <span className="gold-text">real sovg‘alar yuting</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={openBotModal}
            className="ruby-btn inline-flex w-fit items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-black transition"
          >
            <Send className="h-4 w-4" />
            <span>Telegram Botda boshlash</span>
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

        {/* Brokers (Alpari Corner Partner Module) + Leaderboards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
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
                <strong className="text-amber-300">Alpari Corner</strong> — XF Grand New Year ekotizimi ichidagi maxsus
                hamkorlik moduli bo‘lib, brokerdagi savdo faolligingizni{" "}
                <strong className="text-white">Trading Leaderboard</strong> va qo‘shimcha{" "}
                <strong className="text-white">Grand Finale biletlariga</strong> aylantiradi.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="block text-xs font-black text-amber-300">Savdo aylanmasi bonusi</strong>
                  <span className="mt-1 block text-xs text-stone-300">
                    Har bir faol savdo reyting ballarini oshiradi
                  </span>
                </div>
                <div className="rounded-xl border border-white/10 bg-black/35 p-3.5">
                  <strong className="block text-xs font-black text-amber-300">Qo‘shimcha biletlar</strong>
                  <span className="mt-1 block text-xs text-stone-300">
                    31-dekabr sovg‘alari uchun ko‘proq imkoniyat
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

          {/* Leaderboards (#rankings) */}
          <div id="rankings" className="gala-card scroll-mt-24 rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-400" />
                <h3 className="font-display text-xl font-black text-white">Reytinglar (TOP-5)</h3>
                <SectionShareButton sectionId="rankings" />
              </div>

              <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1">
                <button
                  type="button"
                  onClick={() => setBoardTab("trading")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
                    boardTab === "trading" ? "bg-red-600 text-white" : "text-stone-400 hover:text-white"
                  }`}
                >
                  Trading Leaderboard
                </button>
                <button
                  type="button"
                  onClick={() => setBoardTab("referral")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-black transition ${
                    boardTab === "referral" ? "bg-red-600 text-white" : "text-stone-400 hover:text-white"
                  }`}
                >
                  Referral Leaderboard
                </button>
              </div>
            </div>

            <div className="mt-4 divide-y divide-white/10 rounded-2xl border border-white/10 bg-black/35">
              {boardTab === "trading"
                ? tradingLeaderboard.map((row) => (
                    <div key={row.rank} className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg font-black ${
                            row.rank === 1
                              ? "bg-amber-400 text-stone-950"
                              : row.rank <= 3
                                ? "bg-red-600/80 text-white"
                                : "bg-white/10 text-stone-300"
                          }`}
                        >
                          {row.rank}
                        </span>
                        <strong className="font-bold text-white">{row.name}</strong>
                      </div>
                      <span className="font-black text-amber-300">{row.score}</span>
                      <span className="hidden items-center gap-1 text-xs text-stone-400 sm:inline-flex">
                        <Award className="h-3.5 w-3.5 text-amber-400" />
                        {row.reward}
                      </span>
                    </div>
                  ))
                : referralLeaderboard.map((row) => (
                    <div key={row.rank} className="flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg font-black ${
                            row.rank === 1
                              ? "bg-amber-400 text-stone-950"
                              : row.rank <= 3
                                ? "bg-red-600/80 text-white"
                                : "bg-white/10 text-stone-300"
                          }`}
                        >
                          {row.rank}
                        </span>
                        <strong className="font-bold text-white">{row.name}</strong>
                      </div>
                      <span className="font-black text-amber-300">{row.invites}</span>
                      <span className="text-xs font-bold text-stone-300">{row.tickets}</span>
                    </div>
                  ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-stone-400">
              <span>To‘liq jonli reyting Telegram botda yangilanadi</span>
              <button
                type="button"
                onClick={openBotModal}
                className="font-black text-amber-300 hover:underline"
              >
                O‘z o‘rningizni ko‘rish →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
