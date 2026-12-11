"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { ArrowRight, Bot, Send, Sparkles, X } from "lucide-react"
import { getOfferById, siteContacts, type DeepLinkProduct } from "@/lib/promo-data"
import OrderModal from "./OrderModal"
import WelcomePromoModal from "./WelcomePromoModal"

type PromoContextValue = {
  activeProduct: DeepLinkProduct | null
  activeSection: string
  highlightedOfferId: string | null
  autoClickingOfferId: string | null
  selectedPropId: string
  setSelectedPropId: (id: string) => void
  openOffer: (id: string) => void
  closeOrder: () => void
  openBotModal: () => void
  scrollToSection: (sectionId: string) => void
}

const PromoContext = createContext<PromoContextValue | null>(null)

export function usePromo() {
  const ctx = useContext(PromoContext)
  if (!ctx) {
    throw new Error("usePromo must be used inside PromoProvider")
  }
  return ctx
}

export function PromoProvider({ children }: { children: ReactNode }) {
  const [activeProduct, setActiveProduct] = useState<DeepLinkProduct | null>(null)
  const [activeSection, setActiveSection] = useState<string>("top")
  const [welcomeOpen, setWelcomeOpen] = useState(false)
  const [botModalOpen, setBotModalOpen] = useState(false)
  const [highlightedOfferId, setHighlightedOfferId] = useState<string | null>(null)
  const [autoClickingOfferId, setAutoClickingOfferId] = useState<string | null>(null)
  const [selectedPropId, setSelectedPropId] = useState<string>("prop-10000")

  const flashElement = useCallback((el: HTMLElement) => {
    const target = (el.querySelector("[data-spotlight]") as HTMLElement | null) ?? el
    target.classList.remove("section-flash")
    void target.offsetWidth
    target.classList.add("section-flash")
    window.setTimeout(() => {
      target.classList.remove("section-flash")
    }, 1600)
  }, [])

  const scrollToSection = useCallback(
    (sectionId: string) => {
      setActiveSection(sectionId)
      if (sectionId === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" })
        window.history.replaceState(null, "", window.location.pathname)
        return
      }
      const el = document.getElementById(sectionId)
      if (!el) return
      el.scrollIntoView({ behavior: "smooth", block: "start" })
      window.history.replaceState(null, "", `#${sectionId}`)
      window.setTimeout(() => flashElement(el), 340)
    },
    [flashElement],
  )

  const openOffer = useCallback((id: string) => {
    const offer = getOfferById(id)
    if (!offer) return
    if (offer.kind === "prop") {
      setSelectedPropId(offer.id)
    }
    setActiveProduct(offer)
    const nextUrl = `${window.location.pathname}?aksiya=${encodeURIComponent(offer.id)}#${offer.sectionId}`
    window.history.replaceState(null, "", nextUrl)
  }, [])

  const closeOrder = useCallback(() => {
    setActiveProduct(null)
    setHighlightedOfferId(null)
    setAutoClickingOfferId(null)
    const hash = window.location.hash || ""
    window.history.replaceState(null, "", `${window.location.pathname}${hash}`)
  }, [])

  const openBotModal = useCallback(() => {
    setBotModalOpen(true)
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const offerParam = params.get("aksiya") || params.get("offer")
    const sectionParam = params.get("section") || params.get("bolim") || window.location.hash.replace("#", "")

    if (offerParam) {
      const offer = getOfferById(offerParam)
      if (!offer) return

      if (offer.kind === "prop") {
        setSelectedPropId(offer.id)
      }

      const timers: number[] = []
      timers.push(
        window.setTimeout(() => {
          const target =
            document.querySelector(`[data-offer-id="${offer.id}"]`) ?? document.getElementById(offer.sectionId)
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "center" })
            setHighlightedOfferId(offer.id)
          }
        }, 250),
      )

      timers.push(
        window.setTimeout(() => {
          setAutoClickingOfferId(offer.id)
        }, 950),
      )

      timers.push(
        window.setTimeout(() => {
          setAutoClickingOfferId(null)
          setActiveProduct(offer)
        }, 1450),
      )

      return () => timers.forEach((id) => window.clearTimeout(id))
    }

    if (sectionParam) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(sectionParam)
        if (el) {
          setActiveSection(sectionParam)
          el.scrollIntoView({ behavior: "smooth", block: "start" })
          window.setTimeout(() => flashElement(el), 360)
        }
      }, 220)
      return () => window.clearTimeout(timer)
    }

    const welcomeTimer = window.setTimeout(() => {
      setWelcomeOpen(true)
    }, 380)
    return () => window.clearTimeout(welcomeTimer)
  }, [flashElement])

  return (
    <PromoContext.Provider
      value={{
        activeProduct,
        activeSection,
        highlightedOfferId,
        autoClickingOfferId,
        selectedPropId,
        setSelectedPropId,
        openOffer,
        closeOrder,
        openBotModal,
        scrollToSection,
      }}
    >
      {children}
      <OrderModal product={activeProduct} onClose={closeOrder} />
      <WelcomePromoModal
        open={welcomeOpen && !activeProduct && !botModalOpen}
        onClose={() => setWelcomeOpen(false)}
        onSelectOffer={openOffer}
        onJumpSection={scrollToSection}
      />

      {/* Grand New Year Telegram Bot Modal */}
      {botModalOpen && (
        <div
          className="modal-backdrop fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onMouseDown={(event) => event.target === event.currentTarget && setBotModalOpen(false)}
        >
          <div className="modal-card gala-card-gold w-full max-w-md rounded-3xl p-6 text-center text-white">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setBotModalOpen(false)}
                aria-label="Yopish"
                className="rounded-full border border-amber-400/30 bg-white/5 p-2 text-amber-200 transition hover:bg-red-600/30 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="pop-enter mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/25 to-red-600/25 text-amber-300">
              <Bot className="h-8 w-8" />
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3 w-3" />
              Telegram Bot ishlab chiqilmoqda
            </span>
            <h2 className="font-display mt-3 text-2xl font-black text-white">
              XF Grand New Year Bot tez kunda ochiladi!
            </h2>
            <p className="mt-2 text-sm leading-6 text-stone-300">
              Tap &amp; Earn, Har kunlik biletlar, Leaderboard va 31-dekabr Grand Finale sovg‘alari Telegram botda
              ishga tushishi bilan <strong className="text-amber-300">@thexorazmforex</strong> kanalida e’lon
              qilinadi.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={siteContacts.telegramChannel}
                target="_blank"
                rel="noreferrer"
                className="gold-btn inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-black transition"
              >
                <Send className="h-4 w-4" />
                <span>@thexorazmforex kanaliga o‘tish</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={siteContacts.telegramAdmin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-950/50 py-3 text-xs font-bold text-red-200 transition hover:bg-red-900/50"
              >
                Savollar uchun: @iamvaisov
              </a>
            </div>
          </div>
        </div>
      )}
    </PromoContext.Provider>
  )
}
