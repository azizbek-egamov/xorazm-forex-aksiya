"use client"

import { ArrowRight, Gift, GraduationCap, Headphones, Smartphone, TrendingUp, Tv, Watch } from "lucide-react"
import { grandPrizes } from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

function PrizeIcon({ kind }: { kind: (typeof grandPrizes)[number]["icon"] }) {
  switch (kind) {
    case "tv":
    case "tv-sm":
      return <Tv className="h-8 w-8 text-amber-300" />
    case "phone":
      return <Smartphone className="h-8 w-8 text-amber-300" />
    case "watch":
      return <Watch className="h-8 w-8 text-amber-300" />
    case "headphones":
      return <Headphones className="h-8 w-8 text-amber-300" />
    case "prop":
      return <TrendingUp className="h-8 w-8 text-amber-300" />
    case "academy":
      return <GraduationCap className="h-8 w-8 text-amber-300" />
  }
}

export default function PrizesStripSection() {
  const { openBotModal } = usePromo()

  return (
    <section id="prizes" className="scroll-mt-20 py-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Gift className="h-5 w-5 text-red-500" />
            <h2 className="font-display text-lg font-black text-white sm:text-xl">Asosiy sovg‘alar</h2>
            <SectionShareButton sectionId="prizes" />
          </div>
          <button
            type="button"
            onClick={openBotModal}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 transition hover:text-amber-200"
          >
            <span>Barcha sovg‘alarni botda ko‘rish</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {grandPrizes.map((prize) => (
            <button
              key={prize.title}
              type="button"
              onClick={openBotModal}
              className="gala-card group flex flex-col items-center rounded-2xl p-4 text-center transition hover:-translate-y-1 hover:border-amber-400/60"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/25 bg-gradient-to-br from-red-950/90 to-black/70 shadow-inner transition group-hover:scale-105">
                <PrizeIcon kind={prize.icon} />
              </div>
              <strong className="mt-3 text-xs font-black text-white sm:text-sm">{prize.title}</strong>
              <span className="mt-1 rounded-full bg-amber-400/15 px-2.5 py-0.5 text-[11px] font-black text-amber-300">
                {prize.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
