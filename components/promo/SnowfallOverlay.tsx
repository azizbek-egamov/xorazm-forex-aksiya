"use client"

const flakes = [
  { left: 2, size: 5, dur: 9, delay: 0, drift: 18, opacity: 0.85 },
  { left: 5, size: 3, dur: 13, delay: 2.1, drift: -14, opacity: 0.6 },
  { left: 8, size: 7, dur: 10.5, delay: 4.5, drift: 22, opacity: 0.9 },
  { left: 11, size: 4, dur: 14, delay: 1.2, drift: -18, opacity: 0.65 },
  { left: 14, size: 6, dur: 11, delay: 6.3, drift: 16, opacity: 0.8 },
  { left: 17, size: 3, dur: 15, delay: 3.4, drift: -12, opacity: 0.55 },
  { left: 20, size: 8, dur: 9.5, delay: 0.8, drift: 25, opacity: 0.85 },
  { left: 23, size: 4, dur: 12.5, delay: 5.1, drift: -20, opacity: 0.7 },
  { left: 26, size: 5, dur: 10, delay: 2.7, drift: 15, opacity: 0.75 },
  { left: 29, size: 3, dur: 16, delay: 7.4, drift: -10, opacity: 0.5 },
  { left: 32, size: 6, dur: 11.5, delay: 1.8, drift: 20, opacity: 0.85 },
  { left: 35, size: 4, dur: 13.5, delay: 4.2, drift: -16, opacity: 0.65 },
  { left: 38, size: 7, dur: 9.8, delay: 6.9, drift: 18, opacity: 0.8 },
  { left: 41, size: 3, dur: 14.5, delay: 0.4, drift: -14, opacity: 0.55 },
  { left: 44, size: 5, dur: 10.8, delay: 3.1, drift: 22, opacity: 0.75 },
  { left: 47, size: 8, dur: 12, delay: 5.8, drift: -24, opacity: 0.9 },
  { left: 50, size: 4, dur: 15.5, delay: 2.3, drift: 12, opacity: 0.6 },
  { left: 53, size: 6, dur: 10.2, delay: 7.1, drift: -18, opacity: 0.8 },
  { left: 56, size: 3, dur: 13.8, delay: 1.5, drift: 14, opacity: 0.55 },
  { left: 59, size: 7, dur: 11.2, delay: 4.9, drift: -20, opacity: 0.85 },
  { left: 62, size: 4, dur: 14.2, delay: 0.9, drift: 16, opacity: 0.65 },
  { left: 65, size: 5, dur: 9.6, delay: 6.2, drift: -15, opacity: 0.8 },
  { left: 68, size: 8, dur: 12.8, delay: 3.7, drift: 24, opacity: 0.9 },
  { left: 71, size: 3, dur: 16.2, delay: 8.1, drift: -12, opacity: 0.5 },
  { left: 74, size: 6, dur: 10.6, delay: 2.4, drift: 19, opacity: 0.8 },
  { left: 77, size: 4, dur: 13.2, delay: 5.5, drift: -17, opacity: 0.65 },
  { left: 80, size: 7, dur: 9.4, delay: 1.1, drift: 21, opacity: 0.85 },
  { left: 83, size: 5, dur: 11.8, delay: 4.6, drift: -19, opacity: 0.75 },
  { left: 86, size: 3, dur: 14.8, delay: 7.7, drift: 13, opacity: 0.55 },
  { left: 89, size: 6, dur: 10.4, delay: 2.9, drift: -16, opacity: 0.85 },
  { left: 92, size: 8, dur: 11.4, delay: 6.0, drift: 22, opacity: 0.9 },
  { left: 95, size: 4, dur: 13.6, delay: 0.6, drift: -14, opacity: 0.7 },
  { left: 98, size: 5, dur: 10.1, delay: 3.9, drift: 15, opacity: 0.8 },
]

export default function SnowfallOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snow-flake"
          style={
            {
              left: `${f.left}%`,
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              animationDuration: `${f.dur}s`,
              animationDelay: `-${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
