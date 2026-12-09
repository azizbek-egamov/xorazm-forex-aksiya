import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://xorazmforex.uz"),
  title: "Xorazm Forex — Yangi Yil Aksiyasi | 1+1 Prop & Sovg‘ali O‘quv Kurslari",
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
  keywords:
    "xorazm forex yangi yil aksiyasi, 1+1 prop aksiya, prop hisob sovg'a, treyding kurslari chegirma, 21 yoshgacha 50% chegirma, real lite prop, xorazm forex",
  openGraph: {
    title: "Xorazm Forex — Yangi Yil Aksiyasi (1+1 Prop + Sovg‘ali Ta’lim)",
    description:
      "Yil oxirigacha maxsus aksiya! 1+1 Prop hisob, 4 mln so‘mga kurs + $5 000 prop sovg‘a, 21 yoshgacha 50% chegirma + $20 depozit.",
    type: "website",
    locale: "uz_UZ",
    images: [{ url: "/images/xorazm-logo.png", width: 600, height: 600, alt: "Xorazm Forex Logo" }],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="uz">
      <body>{children}</body>
    </html>
  )
}
