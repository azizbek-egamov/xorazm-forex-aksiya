"use client"

import Image from "next/image"
import { Clock3, Instagram, MapPin, Phone, Send, Youtube } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import Reveal from "./Reveal"
import SectionShareButton from "./SectionShareButton"

export default function PromoFooter() {
  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-20 border-t border-red-500/20 bg-[#0d0507] pb-24 pt-8 text-white sm:pb-8"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-[32px] p-4 sm:rounded-[38px] sm:p-6">
        <div className="grid gap-6 border-b border-white/10 pb-7 md:grid-cols-3">
          <Reveal delay={0}>
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/xorazm-logo-cropped.png"
                alt="Xorazm Forex"
                width={52}
                height={52}
                className="h-11 w-11 rounded-lg bg-white object-contain p-1"
              />
              <div>
                <strong className="font-display block text-base font-black text-white">XORAZM FOREX</strong>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  XF Grand New Year 2026
                </span>
              </div>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-stone-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{siteContacts.address}</span>
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-xs text-stone-400">
              <Clock3 className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{siteContacts.workHours}</span>
            </p>
          </div>
          </Reveal>

          <Reveal delay={100}>
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">Tezkor aloqa</h3>
              <SectionShareButton sectionId="contact" />
            </div>
            <div className="mt-4 space-y-2.5">
              <a
                href={`tel:${siteContacts.propManagerPhone.raw}`}
                className="flex items-center justify-between rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-2.5 text-sm font-black text-amber-300 transition hover:bg-amber-400/20"
              >
                <span className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  {siteContacts.propManagerPhone.number}
                </span>
                <span className="text-[10px] uppercase text-white">Prop Menedjer</span>
              </a>
              {siteContacts.officePhones.map((phone) => (
                <a
                  key={phone.number}
                  href={`tel:${phone.raw}`}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-stone-200 transition hover:border-amber-400/40 hover:text-white"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-amber-400" />
                    {phone.number}
                  </span>
                  <span className="text-[10px] text-stone-400">Ofis</span>
                </a>
              ))}
            </div>
          </div>
          </Reveal>

          <Reveal delay={200}>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-300">Telegram &amp; Ijtimoiy tarmoqlar</h3>
            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="gold-btn mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-black transition"
            >
              <Send className="h-4 w-4" />
              <span>Telegram Admin: @iamvaisov</span>
            </a>

            <div className="mt-4 flex gap-3">
              <a
                aria-label="Instagram"
                href={siteContacts.instagram}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/5 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                aria-label="Telegram Kanal"
                href={siteContacts.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/5 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                aria-label="YouTube"
                href={siteContacts.youtube}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/15 bg-white/5 p-3 text-stone-300 transition hover:border-amber-400 hover:text-amber-300"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
          </Reveal>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>© 2026 Xorazm Forex. Barcha huquqlar himoyalangan.</p>
          <p>Ta’lim va konsultatsiya xizmatlari. Daromad kafolatlanmaydi.</p>
        </div>
        </div>
      </div>
    </footer>
  )
}
