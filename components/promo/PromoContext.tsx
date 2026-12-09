"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import { getOfferById, type DeepLinkProduct } from "@/lib/promo-data"
import OrderModal from "./OrderModal"

type PromoContextValue = {
  activeProduct: DeepLinkProduct | null
  highlightedOfferId: string | null
  autoClickingOfferId: string | null
  selectedPropId: string
  setSelectedPropId: (id: string) => void
  openOffer: (id: string) => void
  closeOrder: () => void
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
  const [highlightedOfferId, setHighlightedOfferId] = useState<string | null>(null)
  const [autoClickingOfferId, setAutoClickingOfferId] = useState<string | null>(null)
  const [selectedPropId, setSelectedPropId] = useState<string>("prop-10000")

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    el.scrollIntoView({ behavior: "smooth", block: "start" })
    window.history.replaceState(null, "", `#${sectionId}`)
  }, [])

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

  // Handle initial deep-link (?aksiya=... or ?offer=... or ?section=... or #hash)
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

      // Step 1: Smoothly scroll to the exact offer card/button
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

      // Step 2: Animate automatic button press on the exact CTA
      timers.push(
        window.setTimeout(() => {
          setAutoClickingOfferId(offer.id)
        }, 950),
      )

      // Step 3: Open the OrderModal automatically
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
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
      }, 220)
      return () => window.clearTimeout(timer)
    }
  }, [])

  return (
    <PromoContext.Provider
      value={{
        activeProduct,
        highlightedOfferId,
        autoClickingOfferId,
        selectedPropId,
        setSelectedPropId,
        openOffer,
        closeOrder,
        scrollToSection,
      }}
    >
      {children}
      <OrderModal product={activeProduct} onClose={closeOrder} />
    </PromoContext.Provider>
  )
}
