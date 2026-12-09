"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowRight, ChevronDown, Flame, Menu, Phone, Send, X } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import CountdownTimer from "./CountdownTimer"
import { usePromo } from "./PromoContext"

const links = [
  ["1+1 Prop", "prop-promo"],
  ["O‘quv aksiyasi", "course-promo"],
  ["Foyda solishtirish", "value-anchor"],
  ["Qoidalar", "prop-rules"],
  ["Aloqa", "contact"],
] as const

export default function PromoHeader() {
  const [open, setOpen] = useState(false)
  const [phoneDropdown, setPhoneDropdown] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { scrollToSection } = usePromo()

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPhoneDropdown(false)
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPhoneDropdown(false)
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", onPointerDown)
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("mousedown", onPointerDown)
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [])

  const goTo = (id: string) => {
    scrollToSection(id)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      {/* Rich Brand Crimson Top Urgency Strip */}
      <div className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 px-3 py-2 text-white">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 text-xs sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-2 font-semibold">
            <Flame className="h-3.5 w-3.5 shrink-0 animate-pulse text-amber-300" />
            <span className="truncate font-black uppercase tracking-wider text-white">YANGI YIL AKSIYASI</span>
            <span className="hidden text-red-100 md:inline">tugashiga qoldi:</span>
            <CountdownTimer variant="bar" />
            <span className="hidden text-[11px] font-semibold text-red-100/90 lg:inline">
              • Joylar cheklangan
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => goTo("prop-promo")}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-black text-red-800 shadow-sm transition hover:bg-amber-300 hover:text-slate-950"
            >
              <span>1+1 Aksiyani olish</span>
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-3"
          aria-label="Bosh sahifaga qaytish"
        >
          <Image
            src="/images/xorazm-logo-cropped.png"
            alt="Xorazm Forex"
            width={56}
            height={56}
            priority
            className="h-11 w-11 object-contain"
          />
          <div className="text-left">
            <strong className="block text-base font-black leading-none tracking-tight text-slate-950 sm:text-lg">
              XORAZM FOREX
            </strong>
            <span className="mt-1 block text-[10px] font-black uppercase tracking-[0.18em] text-red-700">
              1+1 Prop &amp; Yangi Yil Aksiyasi
            </span>
          </div>
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Asosiy navigatsiya">
          {links.map(([label, id]) => (
            <button
              type="button"
              key={id}
              onClick={() => goTo(id)}
              className="text-sm font-bold text-slate-600 transition hover:text-red-700"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div ref={dropdownRef} className="relative hidden xl:block">
            <button
              type="button"
              onClick={() => setPhoneDropdown((v) => !v)}
              aria-expanded={phoneDropdown}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-900 transition hover:border-red-300 hover:bg-red-50/50"
            >
              <Phone className="h-3.5 w-3.5 text-red-700" />
              <span>{siteContacts.propManagerPhone.number}</span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            {phoneDropdown && (
              <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl">
                <p className="px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-red-700">
                  1+1 Prop hisoblar (10 daqiqada)
                </p>
                <a
                  href={`tel:${siteContacts.propManagerPhone.raw}`}
                  className="flex items-center justify-between rounded-xl bg-red-50 p-2.5 font-black text-red-800 hover:bg-red-100"
                >
                  <span>{siteContacts.propManagerPhone.number}</span>
                  <span className="text-[10px] font-extrabold uppercase text-red-700">Prop Menedjer</span>
                </a>
                <div className="my-2 border-t border-slate-100" />
                <p className="px-2 pb-1 text-[10px] font-black uppercase tracking-wider text-slate-400">
                  O‘quv aksiyalari / Ofis
                </p>
                {siteContacts.officePhones.map((phone) => (
                  <a
                    key={phone.number}
                    href={`tel:${phone.raw}`}
                    className="flex items-center justify-between rounded-xl p-2 font-bold text-slate-800 hover:bg-red-50 hover:text-red-700"
                  >
                    <span>{phone.number}</span>
                    <span className="text-[10px] font-semibold text-slate-400">Ofis</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => goTo("prop-promo")}
            className="hidden rounded-xl bg-red-700 px-5 py-2.5 text-sm font-black text-white shadow-md shadow-red-700/20 transition hover:bg-red-800 sm:block"
          >
            Joyni band qilish
          </button>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="rounded-xl border border-slate-200 p-2.5 text-slate-900 lg:hidden"
            aria-expanded={open}
            aria-label="Mobil menyu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-5 shadow-2xl lg:hidden">
          <div className="space-y-1">
            {links.map(([label, id]) => (
              <button
                type="button"
                key={id}
                onClick={() => goTo(id)}
                className="block w-full rounded-xl px-4 py-3 text-left font-bold text-slate-800 transition hover:bg-red-50 hover:text-red-700"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
            <a
              href={`tel:${siteContacts.propManagerPhone.raw}`}
              className="flex items-center justify-between rounded-xl border-2 border-red-600 bg-red-50 px-4 py-3 text-sm font-black text-red-900"
            >
              <span className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-red-700" />
                {siteContacts.propManagerPhone.number}
              </span>
              <span className="rounded-full bg-red-700 px-2.5 py-0.5 text-[10px] font-black text-white">
                PROP MENEDJER
              </span>
            </a>

            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3 text-sm font-black text-white"
            >
              <Send className="h-4 w-4 text-amber-300" />
              <span>Telegram: @iamvaisov</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
