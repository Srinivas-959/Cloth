import type React from "react"
import type { Metadata } from "next"
import { Geist, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import Script from "next/script"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Maneki Neko - Premium Unisex Streetwear",
  description:
    "Discover premium unisex clothing inspired by the Japanese lucky cat. Shop hoodies, sweatshirts, and t-shirts that bring luck, warmth, and style.",
  keywords: "streetwear, unisex clothing, lucky cat, Maneki Neko, premium fashion",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Toaster />
        <Analytics />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      </body>
    </html>
  )
}
