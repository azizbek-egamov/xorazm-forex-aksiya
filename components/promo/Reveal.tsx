"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

type RevealVariant = "up" | "left" | "right" | "zoom"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  variant?: RevealVariant
  immediate?: boolean
}

const hiddenTransform: Record<RevealVariant, string> = {
  up: "translate3d(0, 26px, 0) scale(0.985)",
  left: "translate3d(-24px, 0, 0)",
  right: "translate3d(24px, 0, 0)",
  zoom: "scale(0.95)",
}

export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true)
      })
      return () => window.cancelAnimationFrame(raf)
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [immediate])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : hiddenTransform[variant],
        transitionProperty: "opacity, transform",
        transitionDuration: "650ms",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}ms`,
        willChange: visible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  )
}
