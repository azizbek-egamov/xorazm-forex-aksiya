"use client"

import { ArrowRight, Check, Clock3, Flame, Gift, Sparkles, Users } from "lucide-react"
import { formatPrice, holidayCourses } from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

export default function HolidayCoursesSection() {
  const { openOffer, highlightedOfferId, autoClickingOfferId } = usePromo()

  return (
    <section id="course-promo" className="scroll-mt-24 border-y border-slate-200 bg-[#f7f7f5] py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="section-kicker">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Yangi yil o‘quv aksiyasi</span>
            </p>
            <SectionShareButton sectionId="course-promo" />
          </div>
          <h2 className="section-title">
            O‘qishga yoziling va <span className="text-red-700">kapitalni sovg‘aga oling</span>
          </h2>
          <p className="section-copy">
            Treydingni 0 dan o‘rganishni rejalashtirganlar uchun ikkita maxsus Yangi yil paketi. Har bir paketda
            joylar soni atigi <strong className="text-slate-950">4–5 ta</strong> qolgan!
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {holidayCourses.map((course) => {
            const percentTaken = Math.round(((course.totalSeats - course.seatsLeft) / course.totalSeats) * 100)
            const isHighlighted = highlightedOfferId === course.id
            const isAutoClicking = autoClickingOfferId === course.id

            return (
              <article
                key={course.id}
                data-offer-id={course.id}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-8 ${
                  isHighlighted
                    ? "border-2 border-red-600 bg-white shadow-2xl ring-4 ring-red-500/35"
                    : course.featured
                      ? "border-2 border-red-600 bg-white shadow-xl shadow-red-900/10"
                      : "border border-slate-200 bg-white shadow-lg"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-red-700">
                    <Gift className="h-3.5 w-3.5" />
                    {course.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-700 px-3 py-1 text-xs font-black text-white">
                    <Flame className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                    Atigi {course.seatsLeft} ta joy qoldi!
                  </span>
                </div>

                <h3 className="mt-5 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
                  {course.title}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">{course.subtitle}</p>

                <div className="mt-5 rounded-2xl bg-gradient-to-r from-red-700 to-red-800 p-4 text-white shadow-md shadow-red-700/20">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-amber-300">
                      <Gift className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-amber-200">
                        Aksiya bonusi (Bepul)
                      </p>
                      <strong className="mt-0.5 block text-base font-black sm:text-lg">{course.giftTitle}</strong>
                      <p className="mt-1 text-xs text-red-100">{course.giftDetail}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-slate-200 py-3.5 text-xs font-bold text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4 text-red-700" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-red-700" />
                    {course.format}
                  </span>
                  <span className="ml-auto rounded-full bg-red-50 px-3 py-1 text-[11px] font-black text-red-700">
                    {course.discountLabel}
                  </span>
                </div>

                <ul className="mt-5 flex-1 space-y-2.5">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-700">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-600">Guruh to‘lish darajasi</span>
                    <span className="text-red-700">
                      {course.seatsLeft} / {course.totalSeats} ta joy qoldi
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-red-700 to-amber-500"
                      style={{ width: `${percentTaken}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Asl narxi: <span className="line-through">{formatPrice(course.originalPrice)}</span>
                    </p>
                    <p className="mt-1 text-3xl font-black text-slate-950">{formatPrice(course.promoPrice)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openOffer(course.id)}
                    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-6 py-4 text-sm font-black text-white shadow-lg shadow-red-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-800 ${
                      isAutoClicking ? "scale-95 bg-red-800 ring-4 ring-amber-400 shadow-2xl" : ""
                    }`}
                  >
                    <span>Joyni band qilish</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
