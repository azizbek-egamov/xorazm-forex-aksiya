"use client"

import { useState } from "react"
import Image from "next/image"
import { Menu, Send, X } from "lucide-react"
import { usePromo } from "./PromoContext"

const navLinks = [
  ["Bosh sahifa", "top"],
  ["O‘qish", "course-promo"],
  ["Prop 1+1", "prop-promo"],
  ["Grand New Year", "grand-new-year"],
  ["Brokerlar", "brokers"],
  ["Reytinglar", "rankings"],
  ["Sovg‘alar", "prizes"],
] as const

export default function PromoHeader() {
  const [open, setOpen] = useState(false)
  const { scrollToSection, openBotModal } = usePromo()

  const goTo = (id: string) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-red-500/20 bg-[#0d0507]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        {/* Brand */}
        <button
          type="button"
          onClick={() => goTo("top")}
          className="flex items-center gap-2.5"
          aria-label="Bosh sahifa"
        >
          <Image
            src="/images/xorazm-logo-cropped.png"
            alt="Xorazm Forex"
            width={40}
            height={40}
            priority
            className="h-9 w-9 rounded-lg bg-white/95 object-contain p-0.5"
          />
          <div className="text-left leading-tight">
            <strong className="font-display block text-sm font-black tracking-wider text-white sm:text-base">
              XORAZM FOREX
            </strong>
            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Grand New Year
            </span>
          </div>
        </button>

        {/* Main Navigation matching brief */}
        <nav className="hidden items-center gap-5 xl:flex" aria-label="Asosiy navigatsiya">
          {navLinks.map(([label, id], index) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              className={`relative py-1 text-xs font-bold tracking-wide transition ${
                index === 0
                  ? "text-amber-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-amber-400"
                  : "text-stone-300 hover:text-amber-300"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <span className="hidden rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-bold text-stone-200 sm:inline-block">
            UZ
          </span>

          <button
            type="button"
            onClick={openBotModal}
            className="ruby-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition sm:text-sm"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Botga o‘tish</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white xl:hidden"
            aria-label="Menyu"
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-red-500/20 bg-[#12070a]/98 px-4 py-4 backdrop-blur-xl xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-left text-xs font-bold text-stone-200 transition hover:border-amber-400/50 hover:text-amber-300"
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
