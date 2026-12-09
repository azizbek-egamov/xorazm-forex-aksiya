"use client"

import { ArrowRight, Check, Clock3, Flame, Gift, GraduationCap, Monitor, Users } from "lucide-react"
import { academyTracks, formatPrice, holidayCourses } from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import SectionShareButton from "./SectionShareButton"

export default function HolidayCoursesSection() {
  const { openOffer, highlightedOfferId, autoClickingOfferId } = usePromo()

  return (
    <section id="course-promo" className="relative z-10 scroll-mt-20 py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-3xl p-2 sm:p-4">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-red-500/40 bg-red-950/60 px-3.5 py-1 text-xs font-black uppercase tracking-[0.18em] text-amber-300">
                <GraduationCap className="h-4 w-4 text-red-400" />
                01. XF Academy — O‘qish (Online + Offline)
              </span>
              <SectionShareButton sectionId="course-promo" />
            </div>
            <h2 className="font-display mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
              Yangi yil chegirmalari va <span className="gold-text">sovg‘ali ta’lim</span>
            </h2>
            <p className="mt-3 text-sm leading-6 text-stone-300 sm:text-base">
              START, ZETA va PRO yo‘nalishlari — online va offline formatda. Yil oxirigacha 2 ta maxsus aksiya:
            </p>
          </div>
        </div>

        {/* 2 Featured New Year Course Promo Cards */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {holidayCourses.map((course) => {
            const percentTaken = Math.round(((course.totalSeats - course.seatsLeft) / course.totalSeats) * 100)
            const isHighlighted = highlightedOfferId === course.id
            const isAutoClicking = autoClickingOfferId === course.id

            return (
              <article
                key={course.id}
                data-offer-id={course.id}
                className={`gala-card relative flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                  isHighlighted ? "ring-4 ring-amber-400" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
                    <Gift className="h-3.5 w-3.5" />
                    {course.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white shadow-md">
                    <Flame className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                    Atigi {course.seatsLeft} ta joy qoldi!
                  </span>
                </div>

                <h3 className="font-display mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-stone-300">{course.subtitle}</p>

                {/* Gold-Bordered Gift Voucher Box */}
                <div className="mt-5 rounded-2xl border border-amber-400/45 bg-gradient-to-r from-red-950/90 via-[#2a1015] to-amber-950/50 p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
                      <Gift className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                        Aksiya sovg‘asi (Bepul)
                      </p>
                      <strong className="mt-0.5 block text-base font-black text-white sm:text-lg">
                        {course.giftTitle}
                      </strong>
                      <p className="mt-1 text-xs text-stone-300">{course.giftDetail}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4 border-y border-white/10 py-3 text-xs font-bold text-stone-300">
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-4 w-4 text-amber-400" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-amber-400" />
                    {course.format}
                  </span>
                  <span className="ml-auto rounded-full border border-red-500/40 bg-red-600/20 px-2.5 py-0.5 text-[11px] font-black text-amber-300">
                    {course.discountLabel}
                  </span>
                </div>

                <ul className="mt-4 flex-1 space-y-2.5">
                  {course.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm leading-6 text-stone-200">
                      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-300">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Progress Bar */}
                <div className="mt-5 rounded-xl border border-white/10 bg-black/35 p-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-stone-400">Guruh to‘lishi</span>
                    <span className="text-amber-300">
                      {course.seatsLeft} / {course.totalSeats} ta joy qoldi
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-red-600 to-amber-400"
                      style={{ width: `${percentTaken}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-bold text-stone-400">
                      Asl narxi: <span className="line-through">{formatPrice(course.originalPrice)}</span>
                    </p>
                    <p className="font-display mt-1 text-3xl font-black text-amber-300">
                      {formatPrice(course.promoPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openOffer(course.id)}
                    className={`gold-btn inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-black transition-all duration-200 ${
                      isAutoClicking ? "scale-95 ring-4 ring-white" : ""
                    }`}
                  >
                    <span>Kursga yozilish</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>

        {/* Academy Tracks Strip: START / ZETA / PRO (Online + Offline) */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {academyTracks.map((track) => (
            <div
              key={track.name}
              className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#17090d]/80 p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                <Monitor className="h-5 w-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <strong className="font-display text-base font-black text-white">{track.name}</strong>
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-amber-200">
                    {track.mode}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-stone-300">{track.note}</p>
              </div>
            </div>
          ))}
        </div>
        </div>
      </div>
    </section>
  )
}
