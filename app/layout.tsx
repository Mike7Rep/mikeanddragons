import { Geist_Mono, Oxanium } from "next/font/google"
import "./globals.css"
import { cn } from "@/lib/utils"

const oxanium = Oxanium({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark font-sans antialiased",
        fontMono.variable,
        oxanium.variable
      )}
    >
      <body>{children}</body>
    </html>
  )
}
