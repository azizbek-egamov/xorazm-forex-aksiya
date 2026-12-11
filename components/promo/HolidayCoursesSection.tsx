"use client"

import { ArrowRight, Check, Clock3, Flame, Gift, GraduationCap, Users } from "lucide-react"
import { formatPrice, holidayCourses } from "@/lib/promo-data"
import { usePromo } from "./PromoContext"
import Reveal from "./Reveal"
import SectionShareButton from "./SectionShareButton"

export default function HolidayCoursesSection() {
  const { openOffer, highlightedOfferId, autoClickingOfferId } = usePromo()

  return (
    <section id="course-promo" className="relative z-10 scroll-mt-20 py-8 md:py-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div data-spotlight className="rounded-[32px] p-4 sm:rounded-[38px] sm:p-6">
          {/* Compact Header */}
          <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-950/60 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-amber-300">
                  <GraduationCap className="h-3.5 w-3.5 text-red-400" />
                  01. O‘qish aksiyasi
                </span>
                <SectionShareButton sectionId="course-promo" />
              </div>
              <h2 className="font-display mt-2 text-2xl font-black tracking-tight text-white sm:text-4xl">
                Yangi yil chegirmalari — <span className="gold-text">START / ZETA / PRO</span>
              </h2>
            </div>
          </div>
          </Reveal>

          {/* 2 Tight, High-Impact Course Promo Cards */}
          <div className="mt-5 grid gap-5 lg:grid-cols-2">
            {holidayCourses.map((course, index) => {
              const isHighlighted = highlightedOfferId === course.id
              const isAutoClicking = autoClickingOfferId === course.id

              return (
                <Reveal key={course.id} delay={index * 120} className="h-full">
                <article
                  data-offer-id={course.id}
                  className={`gala-card relative flex h-full flex-col justify-between rounded-3xl p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6 ${
                    isHighlighted ? "ring-4 ring-amber-400" : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
                        <Gift className="h-3 w-3" />
                        {course.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-black text-white">
                        <Flame className="h-3.5 w-3.5 animate-pulse text-amber-300" />
                        {course.seatsLeft} ta joy qoldi
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-black tracking-tight text-white sm:text-2xl">
                      {course.title}
                    </h3>

                    {/* Compact Gift Strip */}
                    <div className="mt-3.5 flex items-center gap-3 rounded-2xl border border-amber-400/45 bg-gradient-to-r from-red-950/90 via-[#2a1015] to-amber-950/50 p-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
                        <Gift className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                          Bepul sovg‘a
                        </p>
                        <strong className="block text-sm font-black text-white sm:text-base">
                          {course.giftTitle}
                        </strong>
                      </div>
                    </div>

                    {/* Short Punchy Bullets (max 3) */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-3 text-xs font-bold text-stone-300">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1">
                        <Clock3 className="h-3.5 w-3.5 text-amber-400" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1">
                        <Users className="h-3.5 w-3.5 text-amber-400" />
                        {course.format}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-amber-200">
                        <Check className="h-3.5 w-3.5 text-amber-400" />
                        0 dan amaliy darslar
                      </span>
                    </div>
                  </div>

                  {/* Price + Direct CTA */}
                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs font-bold text-stone-400">
                        <span className="line-through">{formatPrice(course.originalPrice)}</span>
                      </p>
                      <p className="font-display text-2xl font-black text-amber-300 sm:text-3xl">
                        {formatPrice(course.promoPrice)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openOffer(course.id)}
                      className={`gold-btn inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-black transition-all duration-200 ${
                        isAutoClicking ? "scale-95 ring-4 ring-white" : ""
                      }`}
                    >
                      <span>Yozilish</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
