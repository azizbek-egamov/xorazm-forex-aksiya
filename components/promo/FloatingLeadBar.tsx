"use client"

import { useState } from "react"
import { ArrowRight, Bot, Gift, MessageCircle, Phone, Send, X } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

export default function FloatingLeadBar() {
  const [expanded, setExpanded] = useState(false)
  const { scrollToSection, openBotModal } = usePromo()

  return (
    <>
      {/* Mobile Sticky Bottom Bar with Slide-Up Entrance */}
      <div className="bar-enter fixed inset-x-0 bottom-0 z-40 border-t border-red-500/30 bg-[#12070a]/95 px-3 py-2.5 text-white backdrop-blur-xl sm:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-stone-400">
              Aksiya tugashiga:
            </span>
            <CountdownTimer variant="compact" />
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("prop-promo")}
            className="gold-btn inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black"
          >
            <Gift className="h-3.5 w-3.5" />
            <span>1+1 Prop</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Desktop Floating Action with Smooth Popover Transition */}
      <div className="bar-enter fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2.5 sm:flex">
        <div
          aria-hidden={!expanded}
          className={`gala-card-gold mb-1 flex w-72 origin-bottom-right flex-col gap-2 rounded-3xl p-4 text-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            expanded
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-3 scale-95 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-amber-300">Tezkor aloqa</span>
            <button
              type="button"
              tabIndex={expanded ? 0 : -1}
              onClick={() => setExpanded(false)}
              className="rounded-full p-1 text-stone-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <a
            href={`tel:${siteContacts.propManagerPhone.raw}`}
            tabIndex={expanded ? 0 : -1}
            style={{ transitionDelay: expanded ? "50ms" : "0ms" }}
            className={`flex items-center justify-between rounded-xl border border-amber-400/35 bg-amber-400/15 p-2.5 text-xs font-black text-amber-300 transition-all duration-300 hover:bg-amber-400/25 ${
              expanded ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <span className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5" />
              {siteContacts.propManagerPhone.number}
            </span>
            <span className="text-[9px] font-extrabold uppercase text-white">Prop</span>
          </a>

          <a
            href={siteContacts.telegramAdmin}
            target="_blank"
            rel="noreferrer"
            tabIndex={expanded ? 0 : -1}
            style={{ transitionDelay: expanded ? "100ms" : "0ms" }}
            className={`flex items-center justify-between rounded-xl border border-white/15 bg-white/5 p-2.5 text-xs font-bold text-stone-200 transition-all duration-300 hover:border-amber-400/40 ${
              expanded ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <span className="flex items-center gap-2">
              <Send className="h-3.5 w-3.5 text-amber-400" />
              @iamvaisov
            </span>
            <span className="text-[10px] text-stone-400">Admin</span>
          </a>

          <button
            type="button"
            tabIndex={expanded ? 0 : -1}
            style={{ transitionDelay: expanded ? "150ms" : "0ms" }}
            onClick={() => {
              setExpanded(false)
              openBotModal()
            }}
            className={`flex items-center justify-between rounded-xl border border-white/10 bg-black/35 p-2.5 text-xs font-semibold text-stone-300 transition-all duration-300 hover:border-amber-400/30 hover:text-white ${
              expanded ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            <span className="flex items-center gap-2">
              <Bot className="h-3.5 w-3.5 text-amber-400" />
              Sovg‘a boti
            </span>
            <span className="text-[10px] text-amber-300">Tez kunda</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="ruby-btn relative flex h-14 w-14 items-center justify-center rounded-full shadow-2xl"
          aria-label="Tezkor aloqa"
          aria-expanded={expanded}
        >
          <span
            className={`absolute transition-all duration-300 ${
              expanded ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
            }`}
          >
            <MessageCircle className="h-5 w-5" />
          </span>
          <span
            className={`absolute transition-all duration-300 ${
              expanded ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          >
            <X className="h-5 w-5" />
          </span>
        </button>
      </div>
    </>
  )
}
