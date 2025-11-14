import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "VESTIMI — Smart Wardrobe & Mirror | Concept Demo",
  description:
    "Vestimi è un progetto di smart wardrobe che suggerisce outfit basati su meteo e calendario. Demo concettuale — dati simulati.",
  keywords: "smart mirror, wardrobe AI, outfit suggestion, fashion tech, Torino",
  openGraph: {
    title: "VESTIMI — Smart Wardrobe & Mirror",
    description: "Il tuo guardaroba intelligente con suggerimenti outfit basati su AI",
    images: ["/images/og-image.jpg"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="it">
      <body className={`${poppins.variable} font-sans antialiased`}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
