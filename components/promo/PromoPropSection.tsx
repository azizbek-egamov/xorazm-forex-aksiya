"use client"

import {
  ArrowRight,
  CalendarCheck2,
  Flame,
  Gift,
  Phone,
  Send,
  ShieldCheck,
  TrendingUp,
  Zap,
} from "lucide-react"
import {
  challengeRules,
  formatPrice,
  PROP_SERVICE_FEE,
  propOnePlusOneTiers,
  realLiteRules,
  siteContacts,
} from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

export default function PromoPropSection() {
  const { openOffer, highlightedOfferId, autoClickingOfferId } = usePromo()

  return (
    <section id="prop-promo" className="relative z-10 scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-3xl p-2 sm:p-4">
        {/* Header */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-950/60 px-3.5 py-1 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
                <TrendingUp className="h-4 w-4 text-red-400" />
                02. PROPTRADING.UZ — 1+1 Aksiya
              </span>
              <SectionShareButton sectionId="prop-promo" />
            </div>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
              1 ta Prop hisob oling — <span className="gold-text">2-hisob REAL LITE SOVG‘A!</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`tel:${siteContacts.propManagerPhone.raw}`}
              className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-xs font-black text-amber-300 transition hover:bg-amber-400/20"
            >
              <Phone className="h-4 w-4" />
              <span>Prop Menedjer: {siteContacts.propManagerPhone.number}</span>
            </a>
            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="ruby-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black transition"
            >
              <Send className="h-3.5 w-3.5" />
              <span>@iamvaisov</span>
            </a>
          </div>
        </div>

        {/* 1+1 High-Contrast Gala Table */}
        <div className="gala-card mt-8 overflow-hidden rounded-3xl">
          <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 border-b border-red-500/30 bg-gradient-to-r from-red-900/90 via-red-700/80 to-red-900/90 px-6 py-4 text-xs font-black uppercase tracking-wider text-white lg:grid">
            <div>Kapital (Imtihonli)</div>
            <div>Aksiya narxi</div>
            <div>🎁 Sovg‘a (Real Lite)</div>
            <div>Kunlik max foyda</div>
            <div>Qoldi (Nalichida)</div>
            <div className="text-right">Xarid qilish</div>
          </div>

          <div className="divide-y divide-white/10">
            {propOnePlusOneTiers.map((tier) => {
              const isCritical = tier.stockLeft <= 9
              const isHighlighted = highlightedOfferId === tier.id
              const isAutoClicking = autoClickingOfferId === tier.id

              return (
                <div
                  key={tier.id}
                  data-offer-id={tier.id}
                  className={`transition-all duration-300 ${
                    isHighlighted
                      ? "relative z-10 bg-red-950/80 ring-4 ring-inset ring-amber-400"
                      : "hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Desktop Row */}
                  <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 px-6 py-4 lg:grid">
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-2xl font-black tracking-tight text-white">
                        {tier.capital}
                      </span>
                      {tier.featured && (
                        <span className="rounded-md bg-amber-400 px-2 py-0.5 text-[10px] font-black uppercase text-stone-950">
                          HIT
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="inline-block rounded-full border border-amber-400/35 bg-black/50 px-4 py-1.5 text-sm font-black text-amber-300">
                        {formatPrice(tier.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-black text-white">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600/25 text-amber-300">
                        <Gift className="h-4 w-4" />
                      </span>
                      <span className="text-lg text-amber-200">{tier.giftAmount}</span>
                    </div>

                    <div className="text-sm font-bold text-stone-200">{tier.dailyProfitRange}</div>

                    <div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${
                          isCritical
                            ? "bg-red-600 text-white"
                            : "border border-white/15 bg-white/5 text-stone-200"
                        }`}
                      >
                        {isCritical && <Flame className="h-3 w-3 animate-pulse text-amber-300" />}
                        {tier.stockLeft} ta qoldi
                      </span>
                    </div>

                    <div className="text-right">
                      <button
                        type="button"
                        onClick={() => openOffer(tier.id)}
                        className={`gold-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black transition-all duration-200 ${
                          isAutoClicking ? "scale-90 ring-4 ring-white" : ""
                        }`}
                      >
                        <span>Sotib olish</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile / Tablet Row */}
                  <div className="flex flex-col gap-3 p-5 lg:hidden">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-2xl font-black text-white">{tier.capital}</span>
                        <span className="rounded-lg border border-amber-400/35 bg-amber-400/15 px-2.5 py-1 text-xs font-black text-amber-300">
                          + {tier.giftAmount} Sovg‘a 🎁
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black ${
                          isCritical ? "bg-red-600 text-white" : "bg-white/10 text-stone-200"
                        }`}
                      >
                        {tier.stockLeft} ta qoldi
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-lg border border-amber-400/35 bg-black/50 px-3 py-1 text-sm font-black text-amber-300">
                          {formatPrice(tier.price)}
                        </span>
                        <p className="mt-1 text-xs font-medium text-stone-400">
                          Max foyda: {tier.dailyProfitRange} • +{formatPrice(PROP_SERVICE_FEE)} xizmat haqi
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openOffer(tier.id)}
                        className={`gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-black transition-all duration-200 ${
                          isAutoClicking ? "scale-90 ring-4 ring-white" : ""
                        }`}
                      >
                        <span>Olish</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col justify-between gap-2 border-t border-white/10 bg-black/40 px-6 py-4 text-xs font-bold text-stone-300 sm:flex-row sm:items-center">
            <span>
              Rasmiylashtirish haqi: +{formatPrice(PROP_SERVICE_FEE)} (Markazda — 300 000 so‘m)
            </span>
            <span className="text-amber-300">⚡ 10 daqiqada tayyor • Payout: har oyning 14-sanasida</span>
          </div>
        </div>

        {/* Rules Dock */}
        <div id="prop-rules" className="mt-6 scroll-mt-20 grid gap-5 lg:grid-cols-3">
          <div className="gala-card rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-600 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                Imtihonli (Challenge) qoidalari
              </div>
              <SectionShareButton sectionId="prop-rules" />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {challengeRules.map((rule) => (
                <div key={rule.label} className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                  <strong className="font-display block text-xl font-black text-amber-300">{rule.metric}</strong>
                  <span className="mt-1 block text-[11px] leading-tight text-stone-300">{rule.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="gala-card rounded-2xl p-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
              <Gift className="h-3.5 w-3.5" />
              Real Lite qoidalari (Sovg‘a)
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {realLiteRules.map((rule) => (
                <div key={rule.label} className="rounded-xl border border-white/10 bg-black/40 p-3 text-center">
                  <strong className="font-display block text-xl font-black text-white">{rule.metric}</strong>
                  <span className="mt-1 block text-[11px] leading-tight text-stone-300">{rule.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="gala-card-gold flex flex-col justify-between rounded-2xl p-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-stone-950">
              <TrendingUp className="h-3.5 w-3.5" />
              Kafolat va Payout
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-white">
              <div className="flex items-center gap-2 font-bold">
                <CalendarCheck2 className="h-4 w-4 text-amber-400" />
                <span>Payout: Har oyning 14-sanasida</span>
              </div>
              <div className="flex items-center gap-2 font-bold">
                <Zap className="h-4 w-4 text-amber-400" />
                <span>Rasmiylashtirish: 10 daqiqada tayyor</span>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}
