"use client"

import { useEffect, useState } from "react"
import { Flame, X } from "lucide-react"
import { liveActivityFeed } from "@/lib/promo-data"

export default function LiveActivityToast() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (dismissed) return

    const initialTimer = window.setTimeout(() => setVisible(true), 4000)
    const cycle = window.setInterval(() => {
      setVisible(false)
      window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % liveActivityFeed.length)
        setVisible(true)
      }, 450)
    }, 10000)

    return () => {
      window.clearTimeout(initialTimer)
      window.clearInterval(cycle)
    }
  }, [dismissed])

  if (dismissed || !visible) return null

  const item = liveActivityFeed[index]

  return (
    <div className="toast-enter fixed bottom-20 left-4 z-40 hidden max-w-xs rounded-2xl border border-red-200 bg-white/95 p-3.5 text-slate-900 shadow-2xl shadow-red-950/10 backdrop-blur-md sm:bottom-5 sm:block">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-700 text-amber-300">
          <Flame className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1 text-xs">
          <p className="font-black text-slate-950">{item.name}</p>
          <p className="mt-0.5 text-slate-600">{item.action}</p>
          <p className="mt-1 text-[10px] font-bold text-red-700">{item.time}</p>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Bildirishnomani yopish"
          className="rounded-md p-1 text-slate-400 transition hover:text-red-700"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}
