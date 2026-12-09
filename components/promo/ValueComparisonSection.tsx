"use client"

import { ArrowRight, Check, X } from "lucide-react"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

const comparisons = [
  {
    name: "1+1 Prop ($10 000 misoli)",
    offerId: "prop-10000",
    regularItems: [
      "$10 000 Imtihonli: ~1 300 000 so‘m",
      "$10 000 Real Lite: ~1 700 000 so‘m",
      "Jami oddiy kunda: 3 000 000+ so‘m",
    ],
    promoPrice: "1 500 000 so‘m",
    promoBonus: "IKKALA HISOB BIRGA ($20 000 kapital)",
    savings: "1 500 000+ so‘m tejaysiz",
  },
  {
    name: "O‘quv + $5 000 Prop",
    offerId: "ny-start-prop",
    regularItems: [
      "Treyding kursi (START): 6 000 000 so‘m",
      "$5 000 Prop hisob: ~950 000 so‘m",
      "Jami oddiy kunda: 6 950 000 so‘m",
    ],
    promoPrice: "4 000 000 so‘m",
    promoBonus: "KURS + $5 000 PROP HISOB SOVG‘A",
    savings: "2 950 000 so‘m tejaysiz",
  },
  {
    name: "21 yoshgacha (50% chegirma)",
    offerId: "ny-youth-50",
    regularItems: [
      "To‘liq kurs to‘lovi: 6 000 000 so‘m",
      "Amaliyot uchun depozit: $0",
      "Chegirmasiz standart shartlar",
    ],
    promoPrice: "3 000 000 so‘m",
    promoBonus: "50% CHEGIRMA + $20 DEPOZIT SOVG‘A",
    savings: "3 000 000 so‘m + $20 tejaysiz",
  },
]

export default function ValueComparisonSection() {
  const { openOffer } = usePromo()

  return (
    <section
      id="value-anchor"
      className="scroll-mt-24 border-y border-red-100 bg-gradient-to-b from-red-50/60 via-white to-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="section-kicker">Matematika aldamaydi</p>
            <SectionShareButton sectionId="value-anchor" />
          </div>
          <h2 className="section-title">
            1-yanvargacha kutib qolsangiz <span className="text-red-700">nima yo‘qotasiz?</span>
          </h2>
          <p className="section-copy">
            Oddiy kunlardagi narxlar va Yangi yil aksiyasi o‘rtasidagi real farqni ko‘ring. Bugun band qilgan mijozlar
            to‘g‘ridan-to‘g‘ri <strong className="text-slate-950">2 baravar ko‘proq qiymat</strong> oladi.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {comparisons.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-red-300 hover:shadow-xl"
            >
              <div>
                <h3 className="text-xl font-black text-slate-950">{item.name}</h3>

                <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                    Oddiy kunda (Yanvardan)
                  </span>
                  <ul className="mt-2.5 space-y-2 text-xs text-slate-500">
                    {item.regularItems.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 rounded-2xl bg-gradient-to-br from-red-700 to-red-800 p-5 text-white shadow-lg shadow-red-700/20">
                  <span className="text-[10px] font-black uppercase tracking-widest text-amber-200">
                    Bugun Yangi Yil Aksiyasida
                  </span>
                  <p className="mt-1 text-2xl font-black text-white">{item.promoPrice}</p>
                  <p className="mt-2 flex items-start gap-1.5 text-xs font-bold text-amber-200">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                    <span>{item.promoBonus}</span>
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <span className="text-xs font-black text-red-700">{item.savings}</span>
                <button
                  type="button"
                  onClick={() => openOffer(item.offerId)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-4 py-2 text-xs font-black text-white transition hover:bg-red-800"
                >
                  <span>Tanlash</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
