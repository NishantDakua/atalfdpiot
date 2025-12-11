import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "AICTE–ATAL FDP | Salesforce Integration with IoT & Fog Computing",
  description:
    "AICTE–ATAL Sponsored 6-Day Faculty Development Programme on Salesforce Integration with IoT & Fog Computing | 15th – 20th December 2025 | APSIT, Thane",
  generator: 'v0.app',
  icons: {
    icon: '/logos/apsit logo (2).png',
    apple: '/logos/apsit logo (2).png',
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
