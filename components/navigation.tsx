"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "@/components/theme-toggle"

const items = [
  { href: "/#career", label: "Career" },
  { href: "/#work", label: "Work" },
  { href: "/resume/", label: "Resume" },
  { href: "/#contact", label: "Contact" },
]

export default function Navigation() {
  const pathname = usePathname()
  const isTeachPage = /^\/teach(\/|$)/.test(pathname)

  // The resume carries its own section nav.
  if (pathname.startsWith("/resume")) return null

  return (
    <header className="sticky top-0 z-50 bg-hero">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <Link href="/" className="whitespace-nowrap font-display text-2xl font-bold tracking-tight">
          Pranay<span className="hidden sm:inline"> Sanghvi</span>
        </Link>

        <div className="flex items-center">
          {/* Students get a focused page without the portfolio links. */}
          {!isTeachPage && (
            <nav aria-label="Main" className="flex items-center">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-[7px] py-2.5 text-[17px] underline-offset-4 hover:underline sm:px-3.5 ${
                    item.label === "Career" ? "max-[439px]:hidden" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
          <ThemeToggle className="-mr-2 ml-1" />
        </div>
      </div>
    </header>
  )
}
