"use client"

import Image from "next/image"
import { Clock3, Instagram, MapPin, Phone, Send, Youtube } from "lucide-react"
import { siteContacts } from "@/lib/promo-data"
import SectionShareButton from "./SectionShareButton"

export default function PromoFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-red-900/20 bg-red-950 pb-24 pt-12 text-white sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 border-b border-white/15 pb-10 md:grid-cols-3">
          {/* Brand */}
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
                <strong className="block text-base font-black">XORAZM FOREX</strong>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
                  Yangi Yil Aksiyasi 2026
                </span>
              </div>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs leading-5 text-red-100/80">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <span>{siteContacts.address}</span>
            </p>
            <p className="mt-1.5 flex items-center gap-2 text-xs text-red-100/80">
              <Clock3 className="h-4 w-4 shrink-0 text-amber-300" />
              <span>{siteContacts.workHours}</span>
            </p>
          </div>

          {/* Direct Phones */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">Tezkor aloqa</h3>
              <SectionShareButton sectionId="contact" label="Havola" />
            </div>
            <div className="mt-4 space-y-2.5">
              <a
                href={`tel:${siteContacts.propManagerPhone.raw}`}
                className="flex items-center justify-between rounded-xl bg-red-800/80 px-4 py-2.5 text-sm font-black text-amber-300 transition hover:bg-red-700"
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
                  className="flex items-center justify-between rounded-xl border border-white/15 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  <span className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 text-red-300" />
                    {phone.number}
                  </span>
                  <span className="text-[10px] text-red-200">Ofis</span>
                </a>
              ))}
            </div>
          </div>

          {/* Socials & Admin */}
          <div>
            <h3 className="text-sm font-black uppercase tracking-wider text-white">Telegram va ijtimoiy tarmoqlar</h3>
            <a
              href={siteContacts.telegramAdmin}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-black text-red-800 transition hover:bg-amber-300 hover:text-slate-950"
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
                className="rounded-xl border border-white/20 p-3 text-red-100 transition hover:bg-white hover:text-red-900"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                aria-label="Telegram Kanal"
                href={siteContacts.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/20 p-3 text-red-100 transition hover:bg-white hover:text-red-900"
              >
                <Send className="h-4 w-4" />
              </a>
              <a
                aria-label="YouTube"
                href={siteContacts.youtube}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/20 p-3 text-red-100 transition hover:bg-white hover:text-red-900"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-red-100/70 sm:flex-row">
          <p>© 2026 Xorazm Forex. Barcha huquqlar himoyalangan.</p>
          <p>Ta’lim va konsultatsiya xizmatlari. Daromad kafolatlanmaydi.</p>
        </div>
      </div>
    </footer>
  )
}
