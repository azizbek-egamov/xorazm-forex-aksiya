"use client"

import { useState } from "react"
import { Check, Link2 } from "lucide-react"
import { copyTextSafely } from "@/lib/clipboard"

export default function SectionShareButton({
  sectionId,
  label = "Havola",
}: {
  sectionId: string
  label?: string
}) {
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
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-all duration-200 active:scale-95 ${
        copied
          ? "scale-105 border-amber-400 bg-amber-400 text-stone-950"
          : "border-white/15 bg-white/5 text-stone-300 hover:border-amber-400/50 hover:text-amber-300"
      }`}
    >
      {copied ? <Check className="h-3 w-3" /> : <Link2 className="h-3 w-3" />}
      <span>{copied ? "Nusxalandi!" : label}</span>
    </button>
  )
}
