"use client"

import { useEffect, useMemo, useState, type FormEvent } from "react"
import { Building2, Calendar, Check, Copy, CreditCard, Gift, Link2, Loader2, ShieldAlert, Upload, X } from "lucide-react"
import { copyTextSafely } from "@/lib/clipboard"
import { formatPrice, siteContacts, type DeepLinkProduct } from "@/lib/promo-data"

export type OrderProduct = DeepLinkProduct

type Props = {
  product: OrderProduct | null
  onClose: () => void
}

const cards = {
  uzcard: { label: "UzCard", number: "5614 6835 1622 0100", holder: "Vaisova M" },
  visa: { label: "Visa", number: "4916 9903 2213 1886", holder: "Xxx" },
} as const

const COURSE_REGULAR_PRICE = 6_000_000
const COURSE_STANDARD_PROMO_PRICE = 4_000_000
const COURSE_YOUTH_PRICE = 3_000_000
const COURSE_STANDARD_GIFT = "$5 000 lik PROP HISOB SOVG‘A"
const COURSE_YOUTH_GIFT = "$20 REAL SAVDO DEPOZITI SOVG‘A"

function calculateAge(birthDateStr: string): number | null {
  if (!birthDateStr) return null
  const birth = new Date(birthDateStr)
  if (Number.isNaN(birth.getTime())) return null
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age -= 1
  }
  return age
}

export default function OrderModal({ product, onClose }: Props) {
  const [step, setStep] = useState<"details" | "payment" | "success">("details")
  const [method, setMethod] = useState<"online" | "cash">("online")
  const [card, setCard] = useState<keyof typeof cards>("uzcard")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [isUnder21, setIsUnder21] = useState(false)
  const [birthDate, setBirthDate] = useState("")
  const [visitTime, setVisitTime] = useState("")
  const [receipt, setReceipt] = useState<File | null>(null)
  const [accepted, setAccepted] = useState(false)
  const [showOferta, setShowOferta] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [copiedCard, setCopiedCard] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)
  const [shareUrl, setShareUrl] = useState("")

  const isCourse = product?.kind === "course"
  const effectivePrice = useMemo(() => {
    if (!product) return 0
    if (product.kind === "course") {
      return isUnder21 ? COURSE_YOUTH_PRICE : COURSE_STANDARD_PROMO_PRICE
    }
    return product.price
  }, [product, isUnder21])

  const effectiveGift = useMemo(() => {
    if (!product) return ""
    if (product.kind === "course") {
      return isUnder21 ? COURSE_YOUTH_GIFT : COURSE_STANDARD_GIFT
    }
    return product.giftText
  }, [product, isUnder21])

  const effectiveTitle = useMemo(() => {
    if (!product) return ""
    if (product.kind === "course") {
      return isUnder21 ? "YOSHLAR PAKETI (21 yoshgacha -50%)" : "TREYDING KURSI + $5 000 PROP"
    }
    return product.title
  }, [product, isUnder21])

  const needsAgeCheck = Boolean(isCourse && isUnder21)
  const total = useMemo(() => (product ? effectivePrice + (product.serviceFee ?? 0) : 0), [product, effectivePrice])
  const age = useMemo(() => calculateAge(birthDate), [birthDate])
  const ageInvalid = Boolean(needsAgeCheck && birthDate && (age === null || age < 12 || age > 21))

  useEffect(() => {
    if (!product) return
    setShareUrl(`${window.location.origin}/?aksiya=${encodeURIComponent(product.id)}#${product.sectionId}`)
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (showOferta) setShowOferta(false)
        else onClose()
      }
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [product, onClose, showOferta])

  useEffect(() => {
    if (!product) {
      setStep("details")
      setMethod("online")
      setName("")
      setPhone("")
      setIsUnder21(false)
      setBirthDate("")
      setVisitTime("")
      setReceipt(null)
      setAccepted(false)
      setShowOferta(false)
      setError("")
      setCopiedLink(false)
    } else {
      setIsUnder21(Boolean(product.requireAgeCheck))
      setBirthDate("")
    }
  }, [product])

  if (!product) return null

  const copyCard = async () => {
    const ok = await copyTextSafely(cards[card].number.replaceAll(" ", ""))
    if (ok) {
      setCopiedCard(true)
      window.setTimeout(() => setCopiedCard(false), 1600)
    } else {
      setError("Karta raqamini avtomatik nusxalab bo‘lmadi, qo‘lda belgilang")
    }
  }

  const copyShareLink = async () => {
    const url = shareUrl || `${window.location.origin}/?aksiya=${encodeURIComponent(product.id)}#${product.sectionId}`
    const ok = await copyTextSafely(url)
    if (ok) {
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2400)
    }
  }

  const canProceedDetails =
    Boolean(name.trim() && phone.trim() && accepted) &&
    (!needsAgeCheck || (Boolean(birthDate) && !ageInvalid))

  const submitCashOrder = async () => {
    const details = [
      `Aksiya: ${effectiveTitle}`,
      `Sovg'a: ${effectiveGift}`,
      `Narx: ${formatPrice(total)}${needsAgeCheck ? " (6 000 000 so'mdan 50% chegirma — 21 yoshgacha)" : ""}`,
      needsAgeCheck ? `Tug'ilgan sana: ${birthDate}` : "",
      `To'lov: markazda naqd (joy band qilish)`,
      `Tashrif vaqti: ${visitTime || "Operator bilan kelishiladi"}`,
    ]
      .filter(Boolean)
      .join("\n")

    const response = await fetch("/api/send-telegram", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        phone: phone.trim(),
        message: details,
      }),
    })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || "Arizani yuborib bo‘lmadi")
  }

  const submitOnlineOrder = async () => {
    if (!receipt) throw new Error("To‘lov chekini yuklang")
    const body = new FormData()
    body.append(
      "courseName",
      `${product.kind === "prop" ? "1+1 PROP AKSIYA" : "XF ACADEMY AKSIYA"}: ${effectiveTitle}${product.subtitle ? ` — ${product.subtitle}` : ""}`,
    )
    body.append(
      "coursePrice",
      `${formatPrice(total)} (${cards[card].label})${needsAgeCheck ? " • 6 mlndan -50%" : ""}`,
    )
    body.append("giftText", effectiveGift)
    if (needsAgeCheck && birthDate) {
      body.append("birthDate", birthDate)
    }
    body.append("fullName", name.trim())
    body.append("phone", phone.trim())
    body.append("receiptImage", receipt)

    const response = await fetch("/api/course-enrollment", { method: "POST", body })
    const data = await response.json()
    if (!response.ok) throw new Error(data.error || "To‘lovni tasdiqlab bo‘lmadi")
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (!canProceedDetails) return
    setLoading(true)
    setError("")
    try {
      if (method === "cash") await submitCashOrder()
      else await submitOnlineOrder()
      setStep("success")
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Xatolik yuz berdi")
    } finally {
      setLoading(false)
    }
  }

  const chooseReceipt = (file?: File) => {
    setError("")
    if (!file) return
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Faqat JPG, PNG yoki WebP rasm yuklang")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("Rasm hajmi 10 MB dan oshmasligi kerak")
      return
    }
    setReceipt(file)
  }

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        className="modal-card gala-card max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-3xl text-white"
      >
        {/* Header with Icon-Only Copy Link + Close */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-white/10 bg-[#180a0e]/95 px-5 py-4 backdrop-blur md:px-7">
          <div>
            <p className="mb-1 text-[11px] font-black uppercase tracking-[0.18em] text-amber-400">
              XF Grand New Year — Rasmiylashtirish
            </p>
            <h2 id="order-title" className="font-display text-xl font-black text-white md:text-2xl">
              {effectiveTitle}
            </h2>
            {product.subtitle && <p className="mt-1 text-xs text-stone-400">{product.subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={copyShareLink}
              title={copiedLink ? "Nusxalandi!" : "Ssilkani nusxalash"}
              aria-label="Ssilkani nusxalash"
              className={`rounded-full border p-2 transition ${
                copiedLink
                  ? "border-amber-400 bg-amber-400 text-stone-950"
                  : "border-white/15 bg-white/5 text-stone-300 hover:border-amber-400/50 hover:text-amber-300"
              }`}
            >
              {copiedLink ? <Check className="h-5 w-5" /> : <Link2 className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Oynani yopish"
              className="rounded-full border border-white/15 bg-white/5 p-2 text-stone-300 transition hover:border-red-500/60 hover:bg-red-600/20 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {step === "success" ? (
          <div key="success" className="step-enter px-6 py-12 text-center md:px-10">
            <div className="pop-enter mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/15 text-amber-300">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="font-display text-2xl font-black text-white">Buyurtmangiz qabul qilindi!</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-stone-300">
              Menejerimiz ma’lumotlarni tekshirib, {product.kind === "prop" ? "10 daqiqa ichida" : "tez orada"} siz bilan
              bog‘lanadi.
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-stone-300">
              <p className="font-bold text-white">Tezkor aloqa:</p>
              <p className="mt-1">
                {product.kind === "prop" ? (
                  <>
                    PROP MENEDJER:{" "}
                    <a href={`tel:${siteContacts.propManagerPhone.raw}`} className="font-black text-amber-300 underline">
                      {siteContacts.propManagerPhone.number}
                    </a>{" "}
                    •{" "}
                    <a
                      href={siteContacts.telegramAdmin}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-white underline"
                    >
                      @iamvaisov
                    </a>
                  </>
                ) : (
                  <>
                    Ofis:{" "}
                    <a href={`tel:${siteContacts.officePhones[0].raw}`} className="font-black text-amber-300 underline">
                      {siteContacts.officePhones[0].number}
                    </a>
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="gold-btn mt-6 rounded-xl px-8 py-3 font-black transition"
            >
              Yopish
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5 p-5 md:p-7">
            {/* Summary Box */}
            <div className="rounded-2xl border border-amber-400/35 bg-black/40 p-5">
              {isCourse && (
                <div className="mb-2 flex items-center justify-between gap-4 text-xs">
                  <span className="text-stone-400">Asl narxi</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-400 line-through">
                      {formatPrice(COURSE_REGULAR_PRICE)}
                    </span>
                    <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-black text-white">
                      {isUnder21 ? "-50% (21 yoshgacha)" : "-2 mln chegirma"}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-stone-400">Aksiya narxi</span>
                <strong key={effectivePrice} className="step-enter text-lg text-white">
                  {formatPrice(effectivePrice)}
                </strong>
              </div>
              {!!product.serviceFee && (
                <div className="mt-2 flex items-center justify-between gap-4 text-sm">
                  <span className="text-stone-400">Rasmiylashtirish va konsultatsiya</span>
                  <span className="font-semibold text-stone-200">{formatPrice(product.serviceFee)}</span>
                </div>
              )}
              <div
                key={effectiveGift}
                className="step-enter mt-3 flex items-center gap-2 rounded-xl border border-amber-400/35 bg-amber-400/10 px-3.5 py-2.5 text-xs font-black text-amber-300"
              >
                <Gift className="h-4 w-4 shrink-0 text-amber-400" />
                <span>SOVG‘A: {effectiveGift}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-bold text-stone-300">Jami to‘lov</span>
                <strong key={total} className="step-enter font-display text-xl text-amber-300">
                  {formatPrice(total)}
                </strong>
              </div>
            </div>

            {step === "details" && (
              <div key="details" className="step-enter space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-xs font-bold uppercase tracking-wider text-stone-300">
                    Ism va familiya
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm font-normal text-white outline-none transition placeholder:text-stone-500 focus:border-amber-400"
                      placeholder="To‘liq ismingiz"
                    />
                  </label>
                  <label className="space-y-2 text-xs font-bold uppercase tracking-wider text-stone-300">
                    Telefon raqam
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      required
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm font-normal text-white outline-none transition placeholder:text-stone-500 focus:border-amber-400"
                      placeholder="+998 90 123 45 67"
                    />
                  </label>
                </div>

                {isCourse && (
                  <div
                    className={`rounded-2xl border p-4 transition-all duration-300 ${
                      isUnder21
                        ? "border-amber-400/60 bg-amber-400/10"
                        : "border-white/15 bg-black/35 hover:border-amber-400/35"
                    }`}
                  >
                    <button
                      type="button"
                      role="switch"
                      aria-checked={isUnder21}
                      onClick={() => setIsUnder21((v) => !v)}
                      className="flex w-full items-center justify-between gap-3 text-left"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <strong className="text-sm font-black text-white">21 yoshdan kichikman</strong>
                          <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-stone-950">
                            6 mln → 3 mln (-50%)
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-stone-300">
                          {isUnder21
                            ? "6 000 000 so‘mdan 50% chegirma qo‘llandi • 3 000 000 so‘m + $20 depozit"
                            : "Tanlasangiz 6 mln so‘mdan 50% chegirma bilan 3 000 000 so‘m bo‘ladi"}
                        </p>
                      </div>
                      <span
                        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
                          isUnder21 ? "bg-amber-400" : "bg-white/20"
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-stone-950 shadow transition-transform duration-200 ${
                            isUnder21 ? "translate-x-6" : "translate-x-1"
                          }`}
                        />
                      </span>
                    </button>

                    {isUnder21 && (
                      <div className="step-enter mt-3.5 border-t border-amber-400/25 pt-3.5">
                        <label className="block space-y-2 text-xs font-bold text-amber-200">
                          <span className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-amber-400" />
                            Tug‘ilgan sanangizni kiriting (pasport/ID bo‘yicha tekshiriladi) *
                          </span>
                          <input
                            type="date"
                            required
                            value={birthDate}
                            onChange={(event) => setBirthDate(event.target.value)}
                            className="w-full rounded-xl border border-white/15 bg-black/50 px-4 py-2.5 text-sm font-normal text-white outline-none transition focus:border-amber-400"
                          />
                        </label>
                        {ageInvalid && (
                          <p className="step-enter mt-2 flex items-center gap-1.5 text-xs font-bold text-red-400">
                            <ShieldAlert className="h-4 w-4 shrink-0" />
                            Ushbu 50% chegirma faqat 21 yoshgacha bo‘lganlar uchun amal qiladi.
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {product.kind === "course" && (
                  <div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-stone-300">
                      To‘lov usulini tanlang
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setMethod("online")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          method === "online"
                            ? "border-amber-400 bg-amber-400/10"
                            : "border-white/10 bg-black/30 hover:border-white/25"
                        }`}
                      >
                        <CreditCard className="mb-2.5 h-5 w-5 text-amber-400" />
                        <strong className="block text-sm text-white">Hozir onlayn to‘layman</strong>
                        <span className="mt-1 block text-xs text-stone-400">Karta orqali to‘lov va chek</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMethod("cash")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          method === "cash"
                            ? "border-amber-400 bg-amber-400/10"
                            : "border-white/10 bg-black/30 hover:border-white/25"
                        }`}
                      >
                        <Building2 className="mb-2.5 h-5 w-5 text-amber-400" />
                        <strong className="block text-sm text-white">Markazda naqd to‘layman</strong>
                        <span className="mt-1 block text-xs text-stone-400">Aksiya joyini band qilish</span>
                      </button>
                    </div>
                  </div>
                )}

                {method === "cash" && product.kind === "course" && (
                  <label className="step-enter block space-y-2 text-xs font-bold uppercase tracking-wider text-stone-300">
                    Qulay tashrif vaqti
                    <input
                      value={visitTime}
                      onChange={(event) => setVisitTime(event.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-sm font-normal text-white outline-none transition placeholder:text-stone-500 focus:border-amber-400"
                      placeholder="Masalan: Ertaga, 15:00"
                    />
                  </label>
                )}

                <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/30 p-4 text-xs leading-5 text-stone-300">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-amber-400"
                  />
                  <span>
                    <button
                      type="button"
                      onClick={() => setShowOferta(true)}
                      className="font-bold text-amber-300 underline hover:text-amber-200"
                    >
                      Ommaviy oferta
                    </button>
                    , shaxsiy ma’lumotlarni qayta ishlash va aksiya shartlariga roziman.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="step-enter rounded-xl border border-red-500/40 bg-red-950/70 p-3 text-xs font-semibold text-red-200">
                    {error}
                  </p>
                )}

                {method === "cash" ? (
                  <button
                    type="submit"
                    disabled={!canProceedDetails || loading}
                    className="gold-btn flex w-full items-center justify-center rounded-xl px-5 py-3.5 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Aksiya joyini band qilish
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setError("")
                      setStep("payment")
                    }}
                    disabled={!canProceedDetails}
                    className="gold-btn w-full rounded-xl px-5 py-3.5 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    To‘lovga o‘tish
                  </button>
                )}
              </div>
            )}

            {step === "payment" && (
              <div key="payment" className="step-enter space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(cards) as Array<keyof typeof cards>).map((key) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setCard(key)}
                      className={`rounded-xl border px-4 py-3 text-sm font-black transition ${
                        card === key
                          ? "border-amber-400 bg-amber-400/15 text-amber-300"
                          : "border-white/15 bg-black/30 text-stone-300"
                      }`}
                    >
                      {cards[key].label}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl border border-white/15 bg-black/40 p-5">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">
                    {cards[card].label} karta raqami
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-lg font-black tracking-wider text-amber-300 sm:text-xl">
                      {cards[card].number}
                    </span>
                    <button
                      type="button"
                      onClick={copyCard}
                      aria-label="Karta raqamini nusxalash"
                      className="rounded-lg border border-white/15 bg-white/5 p-2.5 text-stone-200 transition hover:border-amber-400 hover:text-amber-300"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-stone-400">
                    Karta egasi: <strong className="text-white">{cards[card].holder}</strong>
                  </p>
                  {copiedCard && <p className="mt-2 text-xs font-bold text-amber-300">Karta raqami nusxalandi!</p>}
                </div>

                <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-amber-400/40 bg-black/30 p-6 text-center transition hover:border-amber-400 hover:bg-amber-400/5">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) => chooseReceipt(event.target.files?.[0])}
                    className="sr-only"
                  />
                  <Upload className="mx-auto h-7 w-7 text-amber-400" />
                  <strong className="mt-3 block text-sm text-white">
                    {receipt ? receipt.name : "To‘lov chekini yuklang"}
                  </strong>
                  <span className="mt-1 block text-xs text-stone-400">JPG, PNG yoki WebP — 10 MB gacha</span>
                </label>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-500/40 bg-red-950/70 p-3 text-xs font-semibold text-red-200">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-bold text-stone-200 transition hover:bg-white/10"
                  >
                    Orqaga
                  </button>
                  <button
                    type="submit"
                    disabled={!receipt || loading}
                    className="gold-btn flex items-center justify-center rounded-xl px-4 py-3 text-sm font-black transition disabled:opacity-45"
                  >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Tasdiqlash
                  </button>
                </div>
              </div>
            )}
          </form>
        )}
      </div>

      {showOferta && (
        <div
          className="modal-backdrop fixed inset-0 z-[130] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onMouseDown={(event) => event.target === event.currentTarget && setShowOferta(false)}
        >
          <div className="modal-card gala-card-gold max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-lg font-black text-amber-300">Ommaviy oferta va aksiya shartlari</h3>
              <button
                type="button"
                onClick={() => setShowOferta(false)}
                className="rounded-full p-1.5 text-stone-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-6 text-stone-300">
              <p>
                1. Xorazm Forex akademiyasi ta’lim dasturlari va prop trading konsultatsiyasi xizmatlarini taqdim etadi.
                Moliyaviy bozorlarda savdo qilish yuqori risk bilan bog‘liq bo‘lib, daromad kafolatlanmaydi.
              </p>
              <p>
                2. <strong className="text-white">1+1 Prop Aksiyasi</strong> doirasida tanlangan Imtihonli hisob bilan
                birga xuddi shu hajmdagi Real Lite hisobi qo‘shimcha sovg‘a sifatida rasmiylashtiriladi.
              </p>
              <p>
                3. <strong className="text-white">21 yoshgacha 50% chegirma</strong> aksiyasi faqat shaxsni
                tasdiqlovchi hujjat tekshirilgandan so‘ng faollashtiriladi.
              </p>
              <p>
                4. To‘lov tasdiqlangach prop hisoblar 10 daqiqada rasmiylashtiriladi. Payout har oyning 14-sanasida
                amalga oshiriladi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowOferta(false)}
              className="gold-btn mt-5 w-full rounded-xl py-3 text-sm font-black"
            >
              Tushundim
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
