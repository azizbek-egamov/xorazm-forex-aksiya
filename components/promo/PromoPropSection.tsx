"use client"

import { ArrowRight, Flame, Gift, Phone, Send, ShieldCheck, TrendingUp } from "lucide-react"
import {
  challengeRules,
  formatPrice,
  PROP_SERVICE_FEE,
  propOnePlusOneTiers,
  realLiteRules,
  siteContacts,
} from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import Reveal from "./Reveal"
import SectionShareButton from "./SectionShareButton"

export default function PromoPropSection() {
  const { openOffer, highlightedOfferId, autoClickingOfferId } = usePromo()

  return (
    <section id="prop-promo" className="relative z-10 scroll-mt-20 py-8 md:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-[32px] p-4 sm:rounded-[38px] sm:p-6">
          {/* Compact Header */}
          <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-950/60 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300">
                  <TrendingUp className="h-3.5 w-3.5 text-red-400" />
                  02. Prop 1+1 Aksiya
                </span>
                <SectionShareButton sectionId="prop-promo" />
              </div>
              <h2 className="font-display mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">
                1 ta Prop oling — <span className="gold-text">2-si REAL LITE SOVG‘A!</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`tel:${siteContacts.propManagerPhone.raw}`}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3.5 py-2 text-xs font-black text-amber-300 transition hover:bg-amber-400/20"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{siteContacts.propManagerPhone.number}</span>
              </a>
              <a
                href={siteContacts.telegramAdmin}
                target="_blank"
                rel="noreferrer"
                className="ruby-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-black transition"
              >
                <Send className="h-3.5 w-3.5" />
                <span>@iamvaisov</span>
              </a>
            </div>
          </div>
          </Reveal>

          {/* 1+1 High-Contrast Gala Table */}
          <Reveal delay={90}>
          <div className="gala-card mt-5 overflow-hidden rounded-3xl">
            <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 border-b border-red-500/30 bg-gradient-to-r from-red-900/90 via-red-700/80 to-red-900/90 px-6 py-3.5 text-xs font-black uppercase tracking-wider text-white lg:grid">
              <div>Kapital (Imtihonli)</div>
              <div>Aksiya narxi</div>
              <div>🎁 Sovg‘a (Real Lite)</div>
              <div>Kunlik max foyda</div>
              <div>Qoldi</div>
              <div className="text-right">Olish</div>
            </div>

            <div className="divide-y divide-white/10">
              {propOnePlusOneTiers.map((tier, index) => {
                const isCritical = tier.stockLeft <= 9
                const isHighlighted = highlightedOfferId === tier.id
                const isAutoClicking = autoClickingOfferId === tier.id

                return (
                  <Reveal key={tier.id} delay={index * 65}>
                  <div
                    data-offer-id={tier.id}
                    className={`transition-all duration-300 ${
                      isHighlighted
                        ? "relative z-10 bg-red-950/80 ring-4 ring-inset ring-amber-400"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* Desktop Row */}
                    <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 px-6 py-3.5 lg:grid">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-xl font-black tracking-tight text-white">
                          {tier.capital}
                        </span>
                        {tier.featured && (
                          <span className="rounded-md bg-amber-400 px-1.5 py-0.5 text-[10px] font-black uppercase text-stone-950">
                            HIT
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="inline-block rounded-full border border-amber-400/35 bg-black/50 px-3.5 py-1 text-sm font-black text-amber-300">
                          {formatPrice(tier.price)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-black text-white">
                        <Gift className="h-4 w-4 text-amber-300" />
                        <span className="text-base text-amber-200">{tier.giftAmount}</span>
                      </div>

                      <div className="text-xs font-bold text-stone-200">{tier.dailyProfitRange}</div>

                      <div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-black ${
                            isCritical
                              ? "bg-red-600 text-white"
                              : "border border-white/15 bg-white/5 text-stone-200"
                          }`}
                        >
                          {isCritical && <Flame className="h-3 w-3 animate-pulse text-amber-300" />}
                          {tier.stockLeft} ta
                        </span>
                      </div>

                      <div className="text-right">
                        <button
                          type="button"
                          onClick={() => openOffer(tier.id)}
                          className={`gold-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-all duration-200 ${
                            isAutoClicking ? "scale-90 ring-4 ring-white" : ""
                          }`}
                        >
                          <span>Sotib olish</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Mobile / Tablet Row */}
                    <div className="flex flex-col gap-2.5 p-4 lg:hidden">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-xl font-black text-white">{tier.capital}</span>
                          <span className="rounded-lg border border-amber-400/35 bg-amber-400/15 px-2 py-0.5 text-xs font-black text-amber-300">
                            + {tier.giftAmount} 🎁
                          </span>
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-black ${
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
                          <p className="mt-1 text-[11px] font-medium text-stone-400">
                            Foyda: {tier.dailyProfitRange} • +{formatPrice(PROP_SERVICE_FEE)} xizmat haqi
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => openOffer(tier.id)}
                          className={`gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black transition-all duration-200 ${
                            isAutoClicking ? "scale-90 ring-4 ring-white" : ""
                          }`}
                        >
                          <span>Olish</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  </Reveal>
                )
              })}
            </div>

            {/* Compact 1-row Rules & Conditions Bar */}
            <div className="grid gap-3 border-t border-white/10 bg-black/45 px-5 py-4 text-xs lg:grid-cols-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-red-600 px-2 py-0.5 text-[10px] font-black uppercase text-white">
                  <ShieldCheck className="h-3 w-3" />
                  Imtihonli
                </span>
                <span className="font-bold text-stone-200">
                  {challengeRules.map((r) => `${r.metric} ${r.label.split(" ")[0].toLowerCase()}`).join(" • ")}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-amber-400/20 px-2 py-0.5 text-[10px] font-black uppercase text-amber-300">
                  <Gift className="h-3 w-3" />
                  Real Lite
                </span>
                <span className="font-bold text-stone-200">
                  {realLiteRules.map((r) => r.metric).join(" / ")} (kunlik / umumiy / aktiv)
                </span>
              </div>

              <div className="font-bold text-amber-300 lg:text-right">
                ⚡ 10 daqiqada • Payout: 14-sana • +{formatPrice(PROP_SERVICE_FEE)} xizmat haqi
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
