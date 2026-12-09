"use client"

const FLAKE_COUNT = 85

const flakes = Array.from({ length: FLAKE_COUNT }, (_, i) => {
  // Deterministic distribution so SSR and client match 100% with zero hydration mismatch
  const left = ((i * 37.3 + (i % 7) * 5.1) % 99) + 0.5
  const size = 3 + ((i * 19) % 8) // 3px .. 10px
  const dur = 6.2 + ((i * 13) % 80) / 10 // 6.2s .. 14.1s
  const delay = ((i * 17) % 140) / 10 // staggered negative delay
  const drift = (i % 2 === 0 ? 1 : -1) * (12 + ((i * 11) % 26))
  const opacity = 0.45 + ((i * 7) % 50) / 100 // 0.45 .. 0.94

  // Responsive density: Mobile = 20, Tablet (sm) = 45, Desktop (lg) = 85
  const visibilityClass = i < 20 ? "" : i < 45 ? "hidden sm:block" : "hidden lg:block"

  return { left, size, dur, delay, drift, opacity, visibilityClass }
})

export default function SnowfallOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden opacity-65 sm:opacity-85 lg:opacity-100"
      aria-hidden="true"
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className={`snow-flake ${f.visibilityClass}`}
          style={
            {
              left: `${f.left.toFixed(2)}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.dur.toFixed(1)}s`,
              animationDelay: `-${f.delay.toFixed(1)}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
