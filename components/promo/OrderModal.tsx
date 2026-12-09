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

  const total = useMemo(() => (product ? product.price + (product.serviceFee ?? 0) : 0), [product])
  const age = useMemo(() => calculateAge(birthDate), [birthDate])
  const ageInvalid = Boolean(product?.requireAgeCheck && birthDate && (age === null || age < 14 || age > 21))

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
      setBirthDate("")
      setVisitTime("")
      setReceipt(null)
      setAccepted(false)
      setShowOferta(false)
      setError("")
      setCopiedLink(false)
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
    (!product.requireAgeCheck || (Boolean(birthDate) && !ageInvalid))

  const submitCashOrder = async () => {
    const details = [
      `Aksiya: ${product.title}`,
      `Sovg'a: ${product.giftText}`,
      `Narx: ${formatPrice(total)}`,
      product.requireAgeCheck ? `Tug'ilgan sana: ${birthDate}` : "",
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
      `${product.kind === "prop" ? "1+1 PROP AKSIYA" : "YANGI YIL KURSI"}: ${product.title}${product.subtitle ? ` — ${product.subtitle}` : ""}`,
    )
    body.append("coursePrice", `${formatPrice(total)} (${cards[card].label})`)
    body.append("giftText", product.giftText)
    if (product.requireAgeCheck && birthDate) {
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
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        className="modal-card max-h-[94vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur md:px-7">
          <div>
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-red-700">
              Yangi yil aksiyasini band qilish
            </p>
            <h2 id="order-title" className="text-xl font-black text-slate-950 md:text-2xl">
              {product.title}
            </h2>
            {product.subtitle && <p className="mt-1 text-sm text-slate-500">{product.subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={copyShareLink}
              title={copiedLink ? "Nusxalandi!" : "Ssilkani nusxalash"}
              aria-label="Ssilkani nusxalash"
              className={`rounded-full border p-2 transition ${
                copiedLink
                  ? "border-red-700 bg-red-700 text-white"
                  : "border-slate-200 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              }`}
            >
              {copiedLink ? <Check className="h-5 w-5" /> : <Link2 className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Oynani yopish"
              className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {step === "success" ? (
          <div className="px-6 py-12 text-center md:px-10">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-red-200 bg-red-50 text-red-700">
              <Check className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-black text-slate-950">Buyurtmangiz qabul qilindi!</h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
              Menejerimiz ma’lumotlarni tekshirib, {product.kind === "prop" ? "10 daqiqa ichida" : "tez orada"} siz bilan
              bog‘lanadi.
            </p>
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-700">
              <p className="font-bold">Tezkor aloqa:</p>
              <p className="mt-1">
                {product.kind === "prop" ? (
                  <>
                    PROP MENEDJER:{" "}
                    <a href={`tel:${siteContacts.propManagerPhone.raw}`} className="font-black text-red-700 underline">
                      {siteContacts.propManagerPhone.number}
                    </a>{" "}
                    •{" "}
                    <a
                      href={siteContacts.telegramAdmin}
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-slate-950 underline"
                    >
                      @iamvaisov
                    </a>
                  </>
                ) : (
                  <>
                    Ofis:{" "}
                    <a href={`tel:${siteContacts.officePhones[0].raw}`} className="font-black text-red-700 underline">
                      {siteContacts.officePhones[0].number}
                    </a>
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-xl bg-red-700 px-8 py-3 font-bold text-white transition hover:bg-red-800"
            >
              Yopish
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5 p-5 md:p-7">
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-slate-950">
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm text-slate-600">Aksiya narxi</span>
                <strong className="text-lg">{formatPrice(product.price)}</strong>
              </div>
              {!!product.serviceFee && (
                <div className="mt-2 flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-600">Rasmiylashtirish va konsultatsiya</span>
                  <span className="font-semibold">{formatPrice(product.serviceFee)}</span>
                </div>
              )}
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 bg-white px-3.5 py-2.5 text-xs font-black text-red-700 shadow-sm">
                <Gift className="h-4 w-4 shrink-0 text-amber-500" />
                <span>SOVG‘A: {product.giftText}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-red-200 pt-3">
                <span className="font-bold">Jami to‘lov</span>
                <strong className="text-xl text-red-700">{formatPrice(total)}</strong>
              </div>
            </div>

            {step === "details" && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-bold text-slate-700">
                    Ism va familiya
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-100"
                      placeholder="To‘liq ismingiz"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-bold text-slate-700">
                    Telefon raqam
                    <input
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      required
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-red-600 focus:ring-4 focus:ring-red-100"
                      placeholder="+998 90 123 45 67"
                    />
                  </label>
                </div>

                {product.requireAgeCheck && (
                  <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4">
                    <label className="block space-y-2 text-sm font-bold text-slate-900">
                      <span className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-red-700" />
                        Tug‘ilgan sanangiz (21 yoshgacha 50% chegirma uchun) *
                      </span>
                      <input
                        type="date"
                        required
                        value={birthDate}
                        onChange={(event) => setBirthDate(event.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-normal outline-none transition focus:border-red-600"
                      />
                    </label>
                    {ageInvalid && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs font-bold text-red-700">
                        <ShieldAlert className="h-4 w-4 shrink-0" />
                        Ushbu 50% chegirma faqat 14–21 yoshdagilar uchun amal qiladi.
                      </p>
                    )}
                  </div>
                )}

                {product.kind === "course" && (
                  <div>
                    <p className="mb-3 text-sm font-bold text-slate-700">To‘lov usulini tanlang</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setMethod("online")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          method === "online"
                            ? "border-red-600 bg-red-50 ring-2 ring-red-100"
                            : "border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <CreditCard className="mb-3 h-5 w-5 text-red-700" />
                        <strong className="block text-slate-950">Hozir onlayn to‘layman</strong>
                        <span className="mt-1 block text-xs text-slate-500">Karta orqali to‘lov va chek</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMethod("cash")}
                        className={`rounded-2xl border p-4 text-left transition ${
                          method === "cash"
                            ? "border-red-600 bg-red-50 ring-2 ring-red-100"
                            : "border-slate-200 hover:border-slate-400"
                        }`}
                      >
                        <Building2 className="mb-3 h-5 w-5 text-red-700" />
                        <strong className="block text-slate-950">Markazda naqd to‘layman</strong>
                        <span className="mt-1 block text-xs text-slate-500">Aksiya joyini band qilish</span>
                      </button>
                    </div>
                  </div>
                )}

                {method === "cash" && product.kind === "course" && (
                  <label className="block space-y-2 text-sm font-bold text-slate-700">
                    Qulay tashrif vaqti
                    <input
                      value={visitTime}
                      onChange={(event) => setVisitTime(event.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none transition focus:border-red-600"
                      placeholder="Masalan: Ertaga, 15:00"
                    />
                  </label>
                )}

                <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    className="mt-1 h-4 w-4 accent-red-700"
                  />
                  <span>
                    <button
                      type="button"
                      onClick={() => setShowOferta(true)}
                      className="font-bold text-red-700 underline hover:text-red-800"
                    >
                      Ommaviy oferta
                    </button>
                    , shaxsiy ma’lumotlarni qayta ishlash va aksiya shartlariga roziman.
                  </span>
                </label>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">
                    {error}
                  </p>
                )}

                {method === "cash" ? (
                  <button
                    type="submit"
                    disabled={!canProceedDetails || loading}
                    className="flex w-full items-center justify-center rounded-xl bg-red-700 px-5 py-3.5 font-bold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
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
                    className="w-full rounded-xl bg-red-700 px-5 py-3.5 font-bold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    To‘lovga o‘tish
                  </button>
                )}
              </>
            )}

            {step === "payment" && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(cards) as Array<keyof typeof cards>).map((key) => (
                    <button
                      type="button"
                      key={key}
                      onClick={() => setCard(key)}
                      className={`rounded-xl border px-4 py-3 font-bold transition ${
                        card === key
                          ? "border-red-600 bg-red-50 text-red-800 ring-2 ring-red-100"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {cards[key].label}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    {cards[card].label} karta raqami
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-lg font-black tracking-wider text-slate-950 sm:text-xl">
                      {cards[card].number}
                    </span>
                    <button
                      type="button"
                      onClick={copyCard}
                      aria-label="Karta raqamini nusxalash"
                      className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:text-red-700"
                    >
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">
                    Karta egasi: <strong className="text-slate-800">{cards[card].holder}</strong>
                  </p>
                  {copiedCard && <p className="mt-2 text-sm font-semibold text-red-700">Karta raqami nusxalandi</p>}
                </div>

                <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 p-6 text-center transition hover:border-red-500 hover:bg-red-50/40">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(event) => chooseReceipt(event.target.files?.[0])}
                    className="sr-only"
                  />
                  <Upload className="mx-auto h-7 w-7 text-red-700" />
                  <strong className="mt-3 block text-slate-900">
                    {receipt ? receipt.name : "To‘lov chekini yuklang"}
                  </strong>
                  <span className="mt-1 block text-xs text-slate-500">JPG, PNG yoki WebP — 10 MB gacha</span>
                </label>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-semibold text-red-800">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStep("details")}
                    className="rounded-xl border border-slate-300 px-4 py-3 font-bold text-slate-700 transition hover:bg-slate-50"
                  >
                    Orqaga
                  </button>
                  <button
                    type="submit"
                    disabled={!receipt || loading}
                    className="flex items-center justify-center rounded-xl bg-red-700 px-4 py-3 font-bold text-white transition hover:bg-red-800 disabled:opacity-50"
                  >
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Tasdiqlash
                  </button>
                </div>
              </>
            )}
          </form>
        )}
      </div>

      {showOferta && (
        <div
          className="fixed inset-0 z-[130] flex items-center justify-center bg-slate-950/60 p-4"
          onMouseDown={(event) => event.target === event.currentTarget && setShowOferta(false)}
        >
          <div className="max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-lg font-black text-slate-950">Ommaviy oferta va aksiya shartlari</h3>
              <button
                type="button"
                onClick={() => setShowOferta(false)}
                className="rounded-full p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
              <p>
                1. Xorazm Forex akademiyasi ta’lim dasturlari va prop trading konsultatsiyasi xizmatlarini taqdim etadi.
                Moliyaviy bozorlarda savdo qilish yuqori risk bilan bog‘liq bo‘lib, daromad kafolatlanmaydi.
              </p>
              <p>
                2. <strong>1+1 Prop Aksiyasi</strong> doirasida tanlangan Imtihonli hisob bilan birga xuddi shu hajmdagi
                Real Lite hisobi qo‘shimcha sovg‘a sifatida rasmiylashtiriladi.
              </p>
              <p>
                3. <strong>21 yoshgacha 50% chegirma</strong> aksiyasi faqat shaxsni tasdiqlovchi hujjat tekshirilgandan
                so‘ng faollashtiriladi.
              </p>
              <p>
                4. To‘lov tasdiqlangach prop hisoblar 10 daqiqada rasmiylashtiriladi. Payout har oyning 14-sanasida
                amalga oshiriladi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowOferta(false)}
              className="mt-5 w-full rounded-xl bg-red-700 py-3 font-bold text-white hover:bg-red-800"
            >
              Tushundim
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
