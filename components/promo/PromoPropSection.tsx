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
  const {
    selectedPropId,
    setSelectedPropId,
    openOffer,
    highlightedOfferId,
    autoClickingOfferId,
  } = usePromo()

  const selectedTier = propOnePlusOneTiers.find((t) => t.id === selectedPropId) ?? propOnePlusOneTiers[2]

  return (
    <section id="prop-promo" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="section-kicker">
                <Gift className="h-4 w-4 text-red-700" />
                <span>1+1 Prop Aksiya • Imtihonli + Real Lite</span>
              </p>
              <SectionShareButton sectionId="prop-promo" />
            </div>
            <h2 className="section-title">
              Imtihonli hisob oling — <span className="text-red-700">REAL LITE hisob SOVG‘A!</span>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${siteContacts.propManagerPhone.raw}`}
              className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-black text-red-800 transition hover:bg-red-100"
            >
              <Phone className="h-4 w-4 text-red-700" />
              <span>Prop Menedjer: {siteContacts.propManagerPhone.number}</span>
            </a>
            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-red-700 px-4 py-3 text-xs font-black text-white shadow-sm transition hover:bg-red-800"
            >
              <Send className="h-3.5 w-3.5 text-amber-300" />
              <span>@iamvaisov</span>
            </a>
          </div>
        </div>

        {/* Interactive Profit & Capital Simulator */}
        <div className="mt-10 rounded-3xl border border-red-200 bg-gradient-to-br from-red-50/60 via-white to-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-red-100 pb-5 lg:flex-row lg:items-center">
            <div>
              <span className="text-[11px] font-black uppercase tracking-[0.18em] text-red-700">
                Foyda kalkulyatori
              </span>
              <h3 className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                Kapitalni tanlang va qo‘lingizga tegadigan 2x kuchni ko‘ring
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {propOnePlusOneTiers.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedPropId(tier.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-black transition sm:text-sm ${
                    selectedPropId === tier.id
                      ? "bg-red-700 text-white shadow-md shadow-red-700/20"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-red-300 hover:text-red-700"
                  }`}
                >
                  {tier.capital}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Sizning jami kapitalingiz (1+1)
              </span>
              <strong className="mt-1.5 block text-2xl font-black text-slate-950">
                ${(selectedTier.numericCapital * 2).toLocaleString("en-US").replaceAll(",", " ")}
              </strong>
              <span className="mt-1 block text-xs font-semibold text-red-700">
                {selectedTier.capital} Imtihonli + {selectedTier.giftAmount} Real Lite
              </span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Real Lite kunlik daromad limiti
              </span>
              <strong className="mt-1.5 block text-2xl font-black text-slate-950">
                {selectedTier.dailyProfitRange}
              </strong>
              <span className="mt-1 block text-xs font-semibold text-slate-500">{selectedTier.paybackDays}</span>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Aksiya narxi (+ rasmiylashtirish)
              </span>
              <strong className="mt-1.5 block text-2xl font-black text-red-700">{formatPrice(selectedTier.price)}</strong>
              <span className="mt-1 block text-xs font-semibold text-slate-500">
                Oddiy qiymati: <span className="line-through">{formatPrice(selectedTier.regularCombinedValue)}</span>
              </span>
            </div>

            <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-red-700 to-red-800 p-4 text-white shadow-lg shadow-red-700/20">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-red-100">Nalichida:</span>
                <span className="inline-flex items-center gap-1 font-black text-amber-200">
                  <Flame className="h-3.5 w-3.5 animate-pulse" />
                  {selectedTier.stockLeft} ta qoldi
                </span>
              </div>
              <button
                type="button"
                onClick={() => openOffer(selectedTier.id)}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-black text-red-800 shadow-sm transition hover:bg-amber-300 hover:text-slate-950"
              >
                <span>Band qilish</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Banner-Style High-Contrast 1+1 Table */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-red-200 bg-white shadow-xl shadow-red-950/10">
          <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 bg-gradient-to-r from-red-800 via-red-700 to-red-800 px-6 py-4 text-xs font-black uppercase tracking-wider text-white lg:grid">
            <div>Kapital (Imtihonli)</div>
            <div>Aksiya narxi</div>
            <div>🎁 Sovg‘a (Real Lite)</div>
            <div>Kunlik max foyda</div>
            <div>Qoldi (Nalichida)</div>
            <div className="text-right">Harakat</div>
          </div>

          <div className="divide-y divide-slate-200">
            {propOnePlusOneTiers.map((tier) => {
              const isCritical = tier.stockLeft <= 9
              const isSelected = selectedPropId === tier.id
              const isHighlighted = highlightedOfferId === tier.id
              const isAutoClicking = autoClickingOfferId === tier.id

              return (
                <div
                  key={tier.id}
                  data-offer-id={tier.id}
                  onClick={() => setSelectedPropId(tier.id)}
                  className={`cursor-pointer transition-all duration-300 ${
                    isHighlighted
                      ? "relative z-10 bg-red-50 ring-4 ring-inset ring-red-500"
                      : isSelected
                        ? "bg-red-50/70"
                        : "hover:bg-slate-50"
                  }`}
                >
                  {/* Desktop Row */}
                  <div className="hidden grid-cols-[1.1fr_1.15fr_1.2fr_1fr_.9fr_1fr] items-center gap-3 px-6 py-4 lg:grid">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl font-black tracking-tight text-slate-950">{tier.capital}</span>
                      {tier.featured && (
                        <span className="rounded-md bg-amber-300 px-2 py-0.5 text-[10px] font-black uppercase text-slate-950">
                          HIT
                        </span>
                      )}
                    </div>

                    <div>
                      <span className="inline-block rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-sm font-black text-red-800">
                        {formatPrice(tier.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-black text-slate-950">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-700">
                        <Gift className="h-4 w-4" />
                      </span>
                      <span className="text-lg">{tier.giftAmount}</span>
                    </div>

                    <div className="text-sm font-extrabold text-slate-700">{tier.dailyProfitRange}</div>

                    <div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${
                          isCritical ? "bg-red-700 text-white" : "bg-red-50 text-red-800"
                        }`}
                      >
                        {isCritical && <Flame className="h-3 w-3 animate-pulse text-amber-300" />}
                        {tier.stockLeft} ta qoldi
                      </span>
                    </div>

                    <div className="text-right">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          openOffer(tier.id)
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2.5 text-xs font-black text-white shadow-sm transition-all duration-200 hover:bg-red-800 ${
                          isAutoClicking ? "scale-90 bg-red-800 ring-4 ring-amber-400 shadow-xl" : ""
                        }`}
                      >
                        <span>Sotib olish</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Mobile / Tablet Compact Row */}
                  <div className="flex flex-col gap-3 p-5 lg:hidden">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-slate-950">{tier.capital}</span>
                        <span className="rounded-lg bg-red-100 px-2.5 py-1 text-xs font-black text-red-700">
                          + {tier.giftAmount} Sovg‘a 🎁
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-black ${
                          isCritical ? "bg-red-700 text-white" : "bg-red-50 text-red-800"
                        }`}
                      >
                        {tier.stockLeft} ta qoldi
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-sm font-black text-red-800">
                          {formatPrice(tier.price)}
                        </span>
                        <p className="mt-1 text-xs font-semibold text-slate-500">
                          Max foyda: {tier.dailyProfitRange} • +{formatPrice(PROP_SERVICE_FEE)} xizmat haqi
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          openOffer(tier.id)
                        }}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-700 px-4 py-3 text-xs font-black text-white transition-all duration-200 ${
                          isAutoClicking ? "scale-90 bg-red-800 ring-4 ring-amber-400 shadow-xl" : ""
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

          <div className="flex flex-col justify-between gap-2 border-t border-slate-200 bg-slate-50 px-6 py-4 text-xs font-bold text-slate-600 sm:flex-row sm:items-center">
            <span>
              Eslatma: Prop hisoblarga +{formatPrice(PROP_SERVICE_FEE)} onlayn rasmiylashtirish va konsultatsiya haqi
              qo‘shiladi (Markazda — 300 000 so‘m).
            </span>
            <span className="text-red-700">⚡ Rasmiylashtirish: 10 daqiqada</span>
          </div>
        </div>

        {/* Rules Cards */}
        <div id="prop-rules" className="mt-10 scroll-mt-24 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-[#f7f7f5] p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-700 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                Imtihonli qoidalari
              </div>
              <SectionShareButton sectionId="prop-rules" label="Havola" />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {challengeRules.map((rule) => (
                <div key={rule.label} className="rounded-2xl border border-slate-200 bg-white p-3 text-center">
                  <strong className="block text-2xl font-black text-red-700">{rule.metric}</strong>
                  <span className="mt-1 block text-[11px] font-semibold leading-4 text-slate-600">{rule.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-[#f7f7f5] p-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-red-800">
              <Gift className="h-3.5 w-3.5 text-red-700" />
              Real Lite hisob qoidalari (Sovg‘a)
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {realLiteRules.map((rule) => (
                <div key={rule.label} className="rounded-2xl border border-slate-200 bg-white p-3 text-center">
                  <strong className="block text-2xl font-black text-slate-950">{rule.metric}</strong>
                  <span className="mt-1 block text-[11px] font-semibold leading-4 text-slate-600">{rule.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border-2 border-red-200 bg-gradient-to-br from-red-50 via-white to-white p-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-red-700 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-white">
              <TrendingUp className="h-3.5 w-3.5" />
              Kafolat va Payout
            </div>
            <div className="mt-4 space-y-2.5 text-sm text-slate-900">
              <div className="flex items-center gap-2.5 font-bold">
                <CalendarCheck2 className="h-4 w-4 text-red-700" />
                <span>Payout: Har oyning 14-sanasida</span>
              </div>
              <div className="flex items-center gap-2.5 font-bold">
                <Zap className="h-4 w-4 text-red-700" />
                <span>Rasmiylashtirish: 10 daqiqada tayyor</span>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-600">
              Hisoblar soni cheklangan. Buyurtma bergach operatorimiz darhol bog‘lanadi.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
