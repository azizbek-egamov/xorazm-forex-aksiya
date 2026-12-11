"use client"

import { ArrowRight, Flame, Gift, GraduationCap, Sparkles, TrendingUp, X } from "lucide-react"
import Reveal from "./Reveal"

type WelcomePromoModalProps = {
  open: boolean
  onClose: () => void
  onSelectOffer: (offerId: string) => void
  onJumpSection: (sectionId: string) => void
}

export default function WelcomePromoModal({
  open,
  onClose,
  onSelectOffer,
  onJumpSection,
}: WelcomePromoModalProps) {
  if (!open) return null

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-3.5 backdrop-blur-md sm:p-5"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label="Yangi Yil Aksiyalari"
    >
      <div className="modal-card gala-card-gold relative w-full max-w-lg overflow-hidden rounded-3xl p-5 text-white sm:p-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-600 via-amber-400 to-red-600" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-amber-300">
              <Sparkles className="h-3 w-3" />
              Yangi yil aksiyasi • 31-dekabrgacha
            </span>
            <h2 className="font-display mt-2.5 text-2xl font-black leading-tight text-white sm:text-3xl">
              Hoziroq <span className="gold-text">aksiyani tanlang!</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-stone-300 transition hover:border-amber-400/50 hover:bg-red-600/30 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {/* 1. O'qish 4 mln + $5 000 Prop */}
          <Reveal immediate delay={90}>
          <button
            type="button"
            onClick={() => {
              onClose()
              onSelectOffer("ny-start-prop")
            }}
            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-amber-400/35 bg-gradient-to-r from-red-950/90 via-[#240d12] to-amber-950/40 p-3.5 text-left transition hover:border-amber-300 hover:bg-red-950"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <strong className="text-sm font-black text-white sm:text-base">O‘qish + $5 000 Prop</strong>
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-black text-white">
                    <Flame className="h-2.5 w-2.5 text-amber-300" />4 joy
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-bold text-amber-300">
                  4 000 000 so‘m <span className="font-normal text-stone-400 line-through">6 mln</span> • $5 000 Prop sovg‘a
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-amber-300 transition group-hover:translate-x-1" />
          </button>
          </Reveal>

          {/* 2. 21 yoshgacha -50% */}
          <Reveal immediate delay={170}>
          <button
            type="button"
            onClick={() => {
              onClose()
              onSelectOffer("ny-youth-50")
            }}
            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 p-3.5 text-left transition hover:border-amber-400/60 hover:bg-white/[0.06]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-300">
                <Gift className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <strong className="text-sm font-black text-white sm:text-base">21 yoshgacha — 50% chegirma</strong>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-black text-amber-200">
                    5 joy
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-bold text-amber-300">
                  3 000 000 so‘m • + $20 depozit sovg‘a 🎁
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-amber-300 transition group-hover:translate-x-1" />
          </button>
          </Reveal>

          {/* 3. Prop 1+1 */}
          <Reveal immediate delay={250}>
          <button
            type="button"
            onClick={() => {
              onClose()
              onJumpSection("prop-promo")
            }}
            className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-red-500/40 bg-gradient-to-r from-[#280b11] to-[#16070a] p-3.5 text-left transition hover:border-amber-400/70 hover:bg-[#320e16]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-600 text-white">
                <TrendingUp className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <strong className="text-sm font-black text-white sm:text-base">1+1 Prop Aksiya</strong>
                  <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-stone-950">
                    REAL LITE SOVG‘A
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-bold text-stone-200">
                  $2 500 – $100 000 • 530 000 so‘mdan • 10 daqiqada tayyor
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-amber-300 transition group-hover:translate-x-1" />
          </button>
          </Reveal>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs font-bold text-stone-300 transition hover:bg-white/10 hover:text-white"
        >
          Saytni ko‘rish
        </button>
      </div>
    </div>
  )
}
