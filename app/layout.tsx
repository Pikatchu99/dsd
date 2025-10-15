import type React from "react"
import type { Metadata } from "next"
import { Poppins, Lato } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
})

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
})

export const metadata: Metadata = {
  title: "D&S TRADING and Services SARL - Export de Produits Agricoles d'Afrique de l'Ouest",
  description:
    "Valoriser les richesses agricoles d'Afrique de l'Ouest avec rigueur et transparence. Export de noix de cajou, karité, sésame, coton, cacao et plus.",
  keywords: "export agricole, Afrique de l'Ouest, noix de cajou, karité, sésame, Burkina Faso, logistique",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode 
}>) {
  return (
    <html lang="fr" className={`${poppins.variable} ${lato.variable}`}>
      <body>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
