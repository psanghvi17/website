"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

/**
 * When students open teach.thepranay.com/, send them to /teach/
 * (same GitHub Pages site; subdomain is DNS-only).
 */
export default function TeachHostRedirect() {
  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    if (typeof window === "undefined") return
    const host = window.location.hostname.toLowerCase()
    const isTeachHost = host === "teach.thepranay.com" || host.startsWith("teach.")
    const atRoot = pathname === "/" || pathname === ""
    if (isTeachHost && atRoot) {
      router.replace("/teach/")
    }
  }, [pathname, router])

  return null
}
