import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import Navbar from "@/components/navbar"
import PageTransition from "@/components/page-transition"

export const metadata: Metadata = {
  title: "Bilal Ajaha - Software Developer",
  description:
    "Full-Stack Developer with 3+ years experience in Python, Java, JavaScript, Cloud, and DevOps. Building tomorrow's digital solutions today.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Navbar align="right" />
        <div className="pt-16">{/* offset for fixed navbar */}
          <PageTransition>
            <Suspense fallback={null}>{children}</Suspense>
          </PageTransition>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
