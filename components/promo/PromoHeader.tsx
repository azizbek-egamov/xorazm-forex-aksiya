"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Flame } from "lucide-react"
import { usePromo } from "./PromoContext"

const navLinks = [
  ["Bosh sahifa", "top"],
  ["O‘qish", "course-promo"],
  ["Prop 1+1", "prop-promo"],
  ["Aloqa", "contact"],
] as const

export default function PromoHeader() {
  const [open, setOpen] = useState(false)
  const { activeSection, scrollToSection } = usePromo()

  const goTo = (id: string) => {
    scrollToSection(id)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <header className="header-enter fixed inset-x-0 top-0 z-50 border-b border-red-500/20 bg-[#0d0507]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          {/* Brand */}
          <button
            type="button"
            onClick={() => goTo("top")}
            className="flex shrink-0 items-center gap-2.5 transition active:scale-95"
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
            <div className="whitespace-nowrap text-left leading-tight">
              <strong className="font-display block text-sm font-black tracking-wider text-white sm:text-base">
                XORAZM FOREX
              </strong>
              <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
                Yangi Yil Aksiyasi
              </span>
            </div>
          </button>

          {/* Clean 4-item Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Asosiy navigatsiya">
            {navLinks.map(([label, id]) => (
              <button
                key={id}
                type="button"
                onClick={() => goTo(id)}
                className={`relative whitespace-nowrap py-1 text-xs font-bold tracking-wide transition ${
                  activeSection === id
                    ? "text-amber-300 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-amber-400"
                    : "text-stone-300 hover:text-amber-300"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => goTo("prop-promo")}
              className="gold-btn inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2 text-xs font-black sm:text-sm"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>1+1 Prop</span>
            </button>

            {/* Animated Morphing Hamburger Button */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300 active:scale-90 md:hidden ${
                open
                  ? "border-amber-400/60 bg-amber-400/15 text-amber-300"
                  : "border-white/15 bg-white/5 text-white hover:border-amber-400/40"
              }`}
              aria-label="Menyu"
              aria-expanded={open}
            >
              <span className="relative flex h-3.5 w-4 flex-col items-center justify-between">
                <span
                  className={`block h-[2px] w-4 origin-center rounded-full bg-current transition-all duration-300 ease-out ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[2px] w-4 rounded-full bg-current transition-all duration-200 ease-out ${
                    open ? "scale-x-0 opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`block h-[2px] w-4 origin-center rounded-full bg-current transition-all duration-300 ease-out ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Smooth Animated Mobile Menu Drawer (Grid-Rows + Staggered Items) */}
        <div
          className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
          aria-hidden={!open}
        >
          <div className="min-h-0">
            <div className="border-t border-red-500/20 bg-[#12070a]/98 px-4 py-4 backdrop-blur-xl">
              <div className="grid grid-cols-2 gap-2.5">
                {navLinks.map(([label, id], index) => {
                  const isActive = activeSection === id
                  return (
                    <button
                      key={id}
                      type="button"
                      tabIndex={open ? 0 : -1}
                      onClick={() => goTo(id)}
                      style={{
                        transitionDelay: open ? `${index * 55}ms` : "0ms",
                      }}
                      className={`rounded-xl border px-3.5 py-3 text-left text-xs font-bold transition-all duration-300 ease-out active:scale-95 ${
                        open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                      } ${
                        isActive
                          ? "border-amber-400/60 bg-amber-400/15 text-amber-300"
                          : "border-white/10 bg-white/5 text-stone-200 hover:border-amber-400/50 hover:text-amber-300"
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Smooth Backdrop behind Open Mobile Menu */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/55 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
    </>
  )
}
