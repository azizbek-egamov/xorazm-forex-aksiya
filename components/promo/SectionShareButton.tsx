"use client"

import { useState } from "react"
import { Check, Link2 } from "lucide-react"
import { copyTextSafely } from "@/lib/clipboard"

export default function SectionShareButton({ sectionId, label = "Havolani nusxalash" }: { sectionId: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    const url = `${window.location.origin}/#${sectionId}`
    const ok = await copyTextSafely(url)
    if (ok) {
      window.history.replaceState(null, "", `#${sectionId}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`#${sectionId} bo‘limi havolasini nusxalash`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
        copied
          ? "border-red-600 bg-red-700 text-white"
          : "border-slate-200 bg-white text-slate-600 hover:border-red-300 hover:text-red-700"
      }`}
    >
      {copied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
      <span>{copied ? "Bo‘lim havolasi nusxalandi!" : label}</span>
    </button>
  )
}
