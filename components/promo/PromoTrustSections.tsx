"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Flame,
  Gift,
  Instagram,
  Loader2,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  UserCheck,
  Youtube,
} from "lucide-react"
import CountdownTimer from "./CountdownTimer"
import GalleryImage, { type GalleryItem } from "./GalleryImage"
import SectionShareButton from "./SectionShareButton"
import { siteContacts } from "@/lib/promo-data"

const trustImages: GalleryItem[] = [
  { src: "/images/corporate/trading-office.webp", alt: "Xorazm Forex trading ofisi", width: 1512, height: 2016 },
  { src: "/images/corporate/graduates-one.webp", alt: "Xorazm Forex bitiruvchilari", width: 1512, height: 2016 },
  { src: "/images/corporate/graduates-two.webp", alt: "Sertifikat olgan o‘quvchilar", width: 1512, height: 2016 },
  {
    src: "/images/corporate/international-team.webp",
    alt: "Xalqaro treyding hamjamiyati bilan uchrashuv",
    width: 4032,
    height: 3024,
  },
]

export function TrustAndProofSection() {
  return (
    <section id="results" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="section-kicker">
                <ShieldCheck className="h-4 w-4 text-red-700" />
                <span>Real ofis va ishonch</span>
              </p>
              <SectionShareButton sectionId="results" />
            </div>
            <h2 className="section-title">Nega aynan Xorazm Forex?</h2>
            <p className="section-copy">
              Biz shunchaki onlayn kanal emasmiz — Urganch shahrida joylashgan real akademiya, jonli mentorlar va
              sinovdan o‘tgan prop tizimimiz bor.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ["10 daqiqa", "To‘lovdan so‘ng prop hisobingiz tezkor ulab beriladi"],
                ["14-sanada Payout", "Har oyning 14-sanasida barqaror foyda yechish"],
                ["Real ofis (Urganch)", "Xohlovchilar markazga kelib naqd to‘lashi mumkin"],
                ["1+1 Kafolat", "Har bir Imtihonli hisobga Real Lite bepul qo‘shiladi"],
              ].map(([title, desc]) => (
                <div key={title} className="rounded-2xl border border-slate-200 bg-[#f7f7f5] p-4">
                  <strong className="block text-base font-black text-red-700">{title}</strong>
                  <p className="mt-1 text-xs leading-5 text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {trustImages.map((item, index) => (
              <GalleryImage
                key={item.src}
                items={trustImages}
                index={index}
                sizes="(max-width: 1024px) 48vw, 320px"
                buttonClassName="h-52 w-full rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:h-64"
                imageClassName="h-full w-full object-cover transition duration-500 group-hover/image:scale-105"
                overlay={
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3.5 pt-12">
                    <p className="text-xs font-bold text-white">{item.alt}</p>
                  </div>
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function PromoFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    [
      "1+1 Prop aksiyasida ikkinchi hisob qachon beriladi?",
      "To‘lovingiz tasdiqlangach, 10 daqiqa ichida sizga ham Imtihonli hisob, ham sovg‘a sifatidagi Real Lite hisob bir vaqtda rasmiylashtirib beriladi.",
    ],
    [
      "4 mln so‘mlik kursdagi $5 000 prop hisob shartlari qanday?",
      "Kurs narxi 6 mln o‘rniga 4 mln so‘m qilib tushirilgan va sizga qo‘shimcha $5 000 lik prop hisob bepul taqdim etiladi. Joylar soni atigi 4 ta qolgan.",
    ],
    [
      "21 yoshgacha 50% chegirma va $20 depozitni qanday olaman?",
      "Buyurtma oynasida tug‘ilgan sanangizni kiritasiz va pasport/ID karta orqali yoshingiz tasdiqlanadi. Kurs 3 mln so‘m bo‘ladi va $20 real savdo depoziti beriladi.",
    ],
    [
      "Real Lite hisobdan kuniga qancha pul ishlash va yechish mumkin?",
      "Tanlangan hajmga qarab $10–$20 dan $600 gacha kunlik foyda limiti mavjud. Payout to‘lovlari har oyning 14-sanasida amalga oshiriladi.",
    ],
    [
      "Aksiya tugasa narxlar rostdan ko‘tariladimi?",
      "Ha. 31-dekabr soat 23:59 dan keyin 1+1 sovg‘ali prop aksiyasi hamda 4 mln / 3 mln o‘quv chegirmalari yopiladi va standart tariflar qaytadi.",
    ],
  ]

  return (
    <section id="faq" className="scroll-mt-24 border-t border-slate-200 bg-[#f7f7f5] py-16 md:py-24">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="section-kicker">Muhim savollar</p>
            <SectionShareButton sectionId="faq" />
          </div>
          <h2 className="section-title">Xariddan oldingi barcha savollarga javob</h2>
          <div className="mt-7 rounded-3xl border border-red-200 bg-red-50 p-6">
            <BarChart3 className="h-6 w-6 text-red-700" />
            <h3 className="mt-3 text-base font-black text-red-950">Risk haqida ogohlantirish</h3>
            <p className="mt-2 text-sm leading-6 text-red-900/80">
              Treyding yuqori moliyaviy risk bilan bog‘liq. Ta’lim va prop hisoblar daromadni kafolatlamaydi. Faqat
              intizom va risk menejment bilan savdo qiling.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map(([question, answer], index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={question}
                className={`overflow-hidden rounded-2xl border transition ${
                  isOpen ? "border-red-500 bg-white shadow-md" : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-black text-slate-950"
                  aria-expanded={isOpen}
                >
                  <span className="text-base">{question}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-base font-bold transition ${
                      isOpen ? "rotate-45 bg-red-700 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && <p className="px-5 pb-5 text-sm leading-6 text-slate-600">{answer}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function FinalUrgencyBanner() {
  return (
    <section className="bg-gradient-to-r from-red-800 via-red-700 to-red-900 py-14 text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-black uppercase tracking-wider text-amber-200">
            <Flame className="h-3.5 w-3.5 animate-pulse" />
            <span>Vaqt tugamoqda</span>
          </div>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
            Yil oxirigacha <CountdownTimer variant="inline-light" /> qoldi. Imkoniyatni qo‘ldan boy bermang!
          </h2>
          <p className="mt-2 text-sm text-red-100 sm:text-base">
            $100 000 (3 ta), $5 000 (6 ta) va 4 mln kursda atigi 4 ta joy qolgan. Hozir band qiling!
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a
            href="#prop-promo"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-black text-red-800 shadow-lg transition hover:bg-amber-300 hover:text-slate-950"
          >
            <Gift className="h-4 w-4 text-red-700" />
            <span>1+1 Prop olish</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#course-promo"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-black text-white transition hover:bg-white hover:text-red-800"
          >
            <span>Kurs aksiyalari</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [topic, setTopic] = useState("1+1 Prop Aksiyasi bo‘yicha")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !phone.trim()) {
      setError("Iltimos, ismingiz va telefon raqamingizni kiriting")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("/api/send-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          message: `Aksiya yo‘nalishi: ${topic}\nXabar: ${message.trim() || "Maslahat so‘raldi"}`,
        }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.error || "Arizani yuborishda xatolik yuz berdi")
      }

      setSuccess(true)
      setName("")
      setPhone("")
      setMessage("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
          {/* Form */}
          <div className="rounded-3xl border border-slate-200 bg-[#f7f7f5] p-6 shadow-sm md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-red-700">
                <MessageSquare className="h-4 w-4" />
                Tezkor ariza qoldirish
              </div>
              <SectionShareButton sectionId="contact" />
            </div>
            <h2 className="mt-2 text-2xl font-black text-slate-950 sm:text-3xl">
              Savolingiz bormi? Joyingizni band qilib beramiz
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Ma’lumot qoldiring — 10 daqiqa ichida operatorimiz bog‘lanib aksiyani rasmiylashtiradi.
            </p>

            {success ? (
              <div className="mt-6 rounded-2xl border border-red-200 bg-white p-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-red-700" />
                <h3 className="mt-3 text-lg font-black text-slate-950">Arizangiz qabul qilindi!</h3>
                <p className="mt-1 text-sm text-slate-600">Tez orada menejerimiz siz bilan bog‘lanadi.</p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="mt-4 rounded-xl bg-red-700 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-800"
                >
                  Yangi ariza yuborish
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Ismingiz *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="To‘liq ismingiz"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-red-600"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Telefon raqamingiz *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+998 90 123 45 67"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-red-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Qaysi aksiya qiziqtirmoqda?
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-red-600"
                  >
                    <option value="1+1 Prop Aksiyasi bo‘yicha">1+1 Prop Aksiyasi (Imtihonli + Real Lite)</option>
                    <option value="4 mln + $5 000 Prop kurs aksiyasi">4 mln so‘m + $5 000 Prop hisob sovg‘a</option>
                    <option value="21 yoshgacha 50% chegirma (3 mln + $20)">21 yoshgacha 50% chegirma (3 mln + $20)</option>
                    <option value="Boshqa savol">Boshqa savollar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Izoh (ixtiyoriy)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Masalan: $10 000 lik 1+1 paket haqida..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 outline-none transition focus:border-red-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-4 text-sm font-black text-white shadow-lg shadow-red-700/20 transition hover:bg-red-800 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Yuborilmoqda...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Arizani yuborish</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Light Red & White Direct Contact Cards */}
          <div className="flex flex-col justify-between gap-5">
            <div className="rounded-3xl border-2 border-red-200 bg-gradient-to-br from-red-50 via-white to-red-50/70 p-6 md:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-700 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-white">
                <UserCheck className="h-3.5 w-3.5" />
                Prop Menedjer • 10 daqiqada ulash
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={`tel:${siteContacts.propManagerPhone.raw}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-3.5 text-sm font-black text-white shadow-md shadow-red-700/20 transition hover:bg-red-800"
                >
                  <Phone className="h-4 w-4" />
                  <span>{siteContacts.propManagerPhone.number}</span>
                </a>
                <a
                  href={siteContacts.telegramAdmin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3.5 text-sm font-black text-red-700 transition hover:bg-red-50"
                >
                  <Send className="h-4 w-4" />
                  <span>@iamvaisov</span>
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-[#f7f7f5] p-6">
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-950">Ofis raqamlari va Manzil</h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {siteContacts.officePhones.map((p) => (
                  <a
                    key={p.number}
                    href={`tel:${p.raw}`}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-black text-slate-900 transition hover:border-red-500 hover:text-red-700"
                  >
                    <Phone className="h-4 w-4 text-red-700" />
                    <span>{p.number}</span>
                  </a>
                ))}
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs font-medium text-slate-600">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                <span>{siteContacts.address}</span>
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-slate-600">
                <Clock3 className="h-4 w-4 shrink-0 text-red-700" />
                <span>{siteContacts.workHours}</span>
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">
              <div className="relative h-[220px] w-full">
                <iframe
                  src={siteContacts.googleMapsIframe}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Xorazm Forex Google Maps"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-red-950 pb-24 pt-12 text-white sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Image
              src="/images/xorazm-logo-cropped.png"
              alt="Xorazm Forex"
              width={56}
              height={56}
              className="h-11 w-11 rounded-lg bg-white object-contain p-1"
            />
            <div>
              <strong className="block text-base font-black">XORAZM FOREX</strong>
              <span className="text-xs font-bold uppercase tracking-widest text-red-300">Yangi Yil Aksiyasi 2026</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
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
              aria-label="Telegram"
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

        <div className="flex flex-col justify-between gap-3 pt-6 text-xs text-red-100/70 sm:flex-row">
          <p>© 2026 Xorazm Forex. Barcha huquqlar himoyalangan.</p>
          <p>Ta’lim va konsultatsiya xizmatlari. Daromad kafolatlanmaydi.</p>
        </div>
      </div>
    </footer>
  )
}
