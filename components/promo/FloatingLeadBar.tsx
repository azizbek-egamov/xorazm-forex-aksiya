"use client"

import { useState } from "react"
import { ArrowRight, Gift, MessageCircle, Phone, Send, X } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

export default function FloatingLeadBar() {
  const [expanded, setExpanded] = useState(false)
  const { scrollToSection, openBotModal } = usePromo()

  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-red-500/30 bg-[#12070a]/95 px-3 py-2.5 text-white backdrop-blur-xl sm:hidden">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-stone-400">
              Finalgacha qoldi:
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

      {/* Desktop Floating Action */}
      <div className="fixed bottom-5 right-5 z-40 hidden flex-col items-end gap-2.5 sm:flex">
        {expanded && (
          <div className="gala-card-gold mb-1 flex w-72 flex-col gap-2 rounded-3xl p-4 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-black uppercase tracking-wider text-amber-300">Tezkor aloqa</span>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="rounded-full p-1 text-stone-400 hover:bg-white/10 hover:text-white"
                aria-label="Yopish"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setExpanded(false)
                openBotModal()
              }}
              className="gold-btn flex items-center gap-3 rounded-2xl p-3 text-left transition"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-black/15">
                <Gift className="h-4 w-4" />
              </span>
              <div>
                <strong className="block text-xs font-black">GRAND NEW YEAR BOT</strong>
                <span className="text-[11px] font-semibold opacity-80">Sovg‘alar &amp; Tapalka</span>
              </div>
            </button>

            <a
              href={`tel:${siteContacts.propManagerPhone.raw}`}
              className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-amber-400/10 p-2.5 text-xs font-black text-amber-300 transition hover:bg-amber-400/20"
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
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-2.5 text-xs font-bold text-stone-200 transition hover:border-amber-400/40"
            >
              <span className="flex items-center gap-2">
                <Send className="h-3.5 w-3.5 text-amber-400" />
                @iamvaisov
              </span>
              <span className="text-[10px] text-stone-400">Admin</span>
            </a>
          </div>
        )}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openBotModal}
            className="gold-btn inline-flex items-center gap-2 rounded-full py-2.5 pl-3.5 pr-4 text-xs font-black transition hover:scale-105"
          >
            <Gift className="h-4 w-4" />
            <span>SOVG‘A BOTI</span>
          </button>

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="ruby-btn relative flex h-14 w-14 items-center justify-center rounded-full transition hover:scale-110"
            aria-label="Tezkor aloqa"
          >
            {expanded ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </>
  )
}
