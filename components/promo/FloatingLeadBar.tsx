"use client"

import { useState } from "react"
import { ArrowRight, Gift, MessageCircle, Phone, Send, X } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

export default function FloatingLeadBar() {
  const [expanded, setExpanded] = useState(false)
  const { scrollToSection } = usePromo()

  return (
    <>
      {/* Mobile Sticky Bottom Conversion Bar (Brand Red & White) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-red-200 bg-white/95 px-3 py-2.5 text-slate-950 shadow-2xl backdrop-blur-md sm:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-slate-500">
              Aksiya tugashiga:
            </span>
            <CountdownTimer variant="bar-light" />
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("prop-promo")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2.5 text-xs font-black text-white shadow-md shadow-red-700/20"
          >
            <Gift className="h-3.5 w-3.5 text-amber-300" />
            <span>Aksiyani olish</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Desktop/Tablet Floating Action Hub */}
      <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2.5 sm:flex">
        {expanded && (
          <div className="mb-1 flex w-72 flex-col gap-2 rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-red-700">Tezkor aloqa</span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Yopish"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-red-700 to-red-800 p-3 text-white transition hover:brightness-105"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/20">
                <Send className="h-4 w-4 text-amber-300" />
              </span>
              <div className="text-left">
                <strong className="block text-xs font-black">TELEGRAM: @IAMVAISOV</strong>
                <span className="text-[11px] text-red-100">10 daqiqada rasmiylashtirish</span>
              </div>
            </a>

            <a
              href={`tel:${siteContacts.propManagerPhone.raw}`}
              className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-2.5 text-xs font-black text-red-900 transition hover:bg-red-100"
            >
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-red-700" />
                {siteContacts.propManagerPhone.number}
              </span>
              <span className="text-[9px] font-extrabold uppercase text-red-700">Prop Menedjer</span>
            </a>

            <a
              href={`tel:${siteContacts.officePhones[0].raw}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-bold text-slate-800 transition hover:bg-red-50 hover:text-red-700"
            >
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-red-700" />
                {siteContacts.officePhones[0].number}
              </span>
              <span className="text-[10px] text-slate-400">Ofis</span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSection("prop-promo")}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-red-200 bg-white py-2.5 pl-3.5 pr-4 text-xs font-black text-red-700 shadow-xl transition hover:scale-105 hover:border-red-600"
          >
            <Gift className="h-4 w-4 text-red-600 transition group-hover:rotate-12" />
            <span>1+1 PROP AKSIYA</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-red-700 text-white shadow-2xl shadow-red-700/40 transition hover:scale-110 hover:bg-red-800"
            aria-label="Tezkor aloqa"
          >
            <span className="absolute -right-1 -top-1 flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[9px] font-black text-slate-950">
                !
              </span>
            </span>
            {expanded ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </>
  )
}
