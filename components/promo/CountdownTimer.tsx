"use client"

import { useEffect, useState } from "react"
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

export default function CountdownTimer({ variant = "gala" }: { variant?: "gala" | "compact" }) {
  const [time, setTime] = useState<TimeLeft | null>(null)

  useEffect(() => {
    setTime(getTimeLeft())
    const timer = window.setInterval(() => setTime(getTimeLeft()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  if (variant === "compact") {
    if (!time) return <span className="font-mono text-xs font-black text-amber-300">--:--:--:--</span>
    if (time.expired) return <span className="text-xs font-black text-amber-300">Grand Finale!</span>
    return (
      <span className="font-mono text-xs font-black text-amber-300">
        {pad(time.days)}k : {pad(time.hours)}s : {pad(time.minutes)}d : {pad(time.seconds)}s
      </span>
    )
  }

  const slots = time
    ? [
        { value: pad(time.days), label: "kun" },
        { value: pad(time.hours), label: "soat" },
        { value: pad(time.minutes), label: "daqiqa" },
        { value: pad(time.seconds), label: "soniya" },
      ]
    : [
        { value: "--", label: "kun" },
        { value: "--", label: "soat" },
        { value: "--", label: "daqiqa" },
        { value: "--", label: "soniya" },
      ]

  return (
    <div className="gala-card flex h-full flex-col justify-center rounded-2xl px-5 py-4">
      <p className="text-center text-[11px] font-black uppercase tracking-[0.2em] text-amber-200/90">
        KATTA FINALGACHA QOLGAN VAQT
      </p>
      {time?.expired ? (
        <p className="mt-3 text-center text-base font-black text-amber-300">31-DEKABR GRAND FINALE BOSHLANDI!</p>
      ) : (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
          {slots.map((slot) => (
            <div
              key={slot.label}
              className="rounded-xl border border-red-500/35 bg-gradient-to-b from-[#2b1016] to-[#12070a] px-2 py-2.5 text-center shadow-inner"
            >
              <div className="font-display text-2xl font-black leading-none text-white sm:text-3xl">{slot.value}</div>
              <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">{slot.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
