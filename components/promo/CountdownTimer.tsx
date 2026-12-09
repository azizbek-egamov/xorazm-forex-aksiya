"use client"

import { useEffect, useState } from "react"
import { Clock } from "lucide-react"
import { PROMO_END_ISO } from "@/lib/promo-data"

type TimeLeft = {
  days: number
  hours: number
  minutes: number
  seconds: number
  expired: boolean
}

function getTimeLeft(): TimeLeft {
  const diff = new Date(PROMO_END_ISO).getTime() - Date.now()
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true }
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    expired: false,
  }
}

const pad = (value: number) => String(value).padStart(2, "0")

export default function CountdownTimer({
  variant = "card",
}: {
  variant?: "bar" | "bar-light" | "card" | "inline-light"
}) {
  const [time, setTime] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (variant === "bar" || variant === "bar-light") {
    const isLight = variant === "bar-light"
    if (!time) {
      return <span className={`font-mono font-black ${isLight ? "text-red-700" : "text-amber-200"}`}>--:--:--:--</span>
    }
    if (time.expired) {
      return <span className={`font-black ${isLight ? "text-red-700" : "text-amber-200"}`}>Oxirgi soatlar!</span>
    }
    return (
      <span
        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-black sm:text-xs ${
          isLight ? "border border-red-200 bg-red-50 text-red-700" : "bg-white/15 text-amber-200"
        }`}
      >
        <span>{pad(time.days)}k</span>:<span>{pad(time.hours)}s</span>:<span>{pad(time.minutes)}d</span>:
        <span>{pad(time.seconds)}s</span>
      </span>
    )
  }

  if (variant === "inline-light") {
    if (!time || time.expired) return null
    return (
      <span className="font-mono font-black text-amber-200">
        {pad(time.days)}k {pad(time.hours)}s {pad(time.minutes)}d {pad(time.seconds)}s
      </span>
    )
  }

  const slots = time
    ? [
        { value: pad(time.days), label: "Kun" },
        { value: pad(time.hours), label: "Soat" },
        { value: pad(time.minutes), label: "Daqiqa" },
        { value: pad(time.seconds), label: "Soniya" },
      ]
    : [
        { value: "--", label: "Kun" },
        { value: "--", label: "Soat" },
        { value: "--", label: "Daqiqa" },
        { value: "--", label: "Soniya" },
      ]

  return (
    <div className="rounded-2xl border border-red-200 bg-white p-4 shadow-lg shadow-red-900/5 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-red-700">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-700" />
          </span>
          <Clock className="h-3.5 w-3.5" />
          <span>Aksiya tugashiga qoldi</span>
        </div>
        <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-black text-red-700">
          1-yanvardan eski narxlar qaytadi
        </span>
      </div>

      {time?.expired ? (
        <p className="mt-3 text-sm font-black text-red-700">
          Yangi yil aksiyasining so‘nggi arizalari yopilmoqda — menejer bilan bog‘laning!
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
          {slots.map((slot) => (
            <div
              key={slot.label}
              className="rounded-xl border border-red-200 bg-gradient-to-b from-red-50 to-white px-2 py-2.5 text-center shadow-sm"
            >
              <div className="font-mono text-2xl font-black leading-none tracking-tight text-red-700 sm:text-3xl">
                {slot.value}
              </div>
              <div className="mt-1.5 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                {slot.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
