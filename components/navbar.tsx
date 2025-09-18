"use client"

import React, { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

type NavItem = {
  id: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]

export function Navbar({ align = "right" as "center" | "right" }) {
  const [activeId, setActiveId] = useState<string>("home")
  const [isAtTop, setIsAtTop] = useState<boolean>(true)
  const headerRef = useRef<HTMLElement | null>(null)

  // Observe sections for active link highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      {
        rootMargin: "-40% 0px -55% 0px", // favor the section near the top-middle
        threshold: [0.01, 0.25, 0.5, 0.75, 1],
      }
    )

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is Element => Boolean(el)
    )
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Track scroll to adjust styles (shadow intensity)
  useEffect(() => {
    const onScroll = () => setIsAtTop(window.scrollY < 4)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const justifyClass = useMemo(() => (align === "center" ? "justify-center" : "justify-end"), [
    align,
  ])

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    const headerHeight = headerRef.current?.offsetHeight ?? 0
    const targetTop = target.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: Math.max(targetTop - headerHeight - 8, 0), behavior: "smooth" })
  }

  return (
    <header
      ref={(node) => (headerRef.current = node)}
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "backdrop-blur supports-[backdrop-filter]:bg-background/65 border-b",
        isAtTop ? "border-transparent" : "border-border/60",
        "transition-[box-shadow,background-color,border-color]",
        isAtTop ? "shadow-none" : "shadow-[0_2px_12px_rgba(0,0,0,0.06)]",
        // entry animation
        "animate-in fade-in slide-in-from-top-4 duration-500"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <Link href="#home" onClick={(e) => handleNavClick(e as any, "home")} className="flex items-center gap-2">
            {/* Optional logo placeholder */}
            <div className="size-6 rounded-sm bg-orange-500" />
            <span className="font-semibold tracking-tight">Bilal</span>
          </Link>

          {/* Desktop nav */}
          <nav className={cn("hidden md:flex flex-1", justifyClass)} aria-label="Main">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id
                return (
                  <li key={item.id}>
                    <Link
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={cn(
                        "group relative inline-flex items-center px-3 py-2 text-sm font-medium",
                        "text-foreground/80 hover:text-foreground transition-colors",
                        isActive && "text-orange-600"
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          "pointer-events-none absolute inset-x-2 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-sm",
                          "bg-orange-500 transition-transform duration-300 ease-out",
                          "group-hover:scale-x-100",
                          isActive && "scale-x-100"
                        )}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button
              asChild
              className={cn(
                "bg-orange-600 text-white hover:bg-orange-600/90",
                "transition-transform active:scale-[0.98]"
              )}
              size="sm"
            >
              <Link href="#contact" onClick={(e) => handleNavClick(e as any, "contact")}>
                Contact
              </Link>
            </Button>
          </div>

          {/* Mobile menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  aria-label="Open menu"
                  className={cn(
                    "inline-flex items-center justify-center rounded-md border border-transparent p-2",
                    "text-foreground/80 hover:text-foreground hover:bg-foreground/5",
                    "transition-colors"
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="size-6"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </SheetTrigger>
              <SheetContent side="top" className="p-0 border-b">
                <div className="px-4 pb-4 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold tracking-tight">Menu</span>
                  </div>
                </div>
                <nav aria-label="Mobile">
                  <ul className="flex flex-col">
                    {NAV_ITEMS.map((item) => {
                      const isActive = activeId === item.id
                      return (
                        <li key={item.id}>
                          <Link
                            href={`#${item.id}`}
                            onClick={(e) => handleNavClick(e, item.id)}
                            className={cn(
                              "block px-4 py-3 text-base",
                              "text-foreground/80 hover:bg-foreground/5",
                              isActive && "text-orange-600"
                            )}
                          >
                            {item.label}
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </nav>
                <div className="px-4 py-4">
                  <Button
                    asChild
                    className="w-full bg-orange-600 text-white hover:bg-orange-600/90"
                  >
                    <Link href="#contact" onClick={(e) => handleNavClick(e as any, "contact")}>
                      Contact
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar


