"use client"

import { useEffect, useState } from "react"
import { Rickshaw } from "@/components/illustrations"
import { links } from "@/lib/profile"

const KEY = "last-auto-reload"

/**
 * Shown when a page breaks in the browser, most often because a script failed to
 * download. Reloads once by itself, then offers a way through if that didn't help.
 */
export default function ErrorPage() {
  const [gaveUp, setGaveUp] = useState(false)

  useEffect(() => {
    try {
      const last = Number(sessionStorage.getItem(KEY) ?? 0)
      // A stalled script can take two minutes to be reported, so wait well past that.
      if (Date.now() - last > 10 * 60_000) {
        sessionStorage.setItem(KEY, String(Date.now()))
        window.location.reload()
        return
      }
    } catch {
      // Storage is blocked, so a reload could loop. Show the message instead.
    }
    setGaveUp(true)
  }, [])

  if (!gaveUp) return <main id="content" className="min-h-screen" />

  return (
    <main id="content" className="wrap py-24 md:py-32">
      <Rickshaw className="mb-8 w-52" />
      <h1 className="display text-5xl md:text-6xl">Oops, flat tyre</h1>
      <p className="mt-5 max-w-[34rem] text-lg text-muted">
        This page didn’t load properly. Try again, or{" "}
        <a href={`mailto:${links.email}`} className="link">
          email me
        </a>{" "}
        and I’ll come to you.
      </p>
      <button type="button" onClick={() => window.location.reload()} className="btn-primary mt-8">
        Try again
      </button>
    </main>
  )
}
