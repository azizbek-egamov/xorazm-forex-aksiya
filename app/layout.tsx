import type { Metadata } from "next"
import { Outfit, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-display",
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://xorazmforex.uz"),
  title: "Xorazm Forex — Yangi Yil Aksiyasi 2026 | 1+1 Prop & Sovg‘alar",
  description:
    "Yangi yil aksiyasi: 1+1 Prop hisob (Imtihonli hisob oling — Real Lite sovg‘a), 4 mln so‘mlik kursda $5 000 Prop hisob sovg‘a, 21 yoshgacha 50% chegirma va $20 depozit sovg‘a!",
  icons: {
    icon: [
      { url: "/favicon-white.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon-white.png",
    apple: "/favicon-white.png",
  },
  openGraph: {
    title: "Xorazm Forex — Yangi Yil Aksiyasi 2026",
    description:
      "Yil oxirigacha maxsus aksiya! 1+1 Prop hisob, 4 mln so‘mga kurs + $5 000 prop sovg‘a, 21 yoshgacha 50% chegirma + $20 depozit.",
    type: "website",
    locale: "uz_UZ",
    images: [{ url: "/images/xorazm-logo.png", width: 600, height: 600, alt: "Xorazm Forex Logo" }],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz" className={`${outfit.variable} ${jakarta.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}
