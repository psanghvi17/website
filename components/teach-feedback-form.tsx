"use client"

import { FormEvent, useEffect, useRef, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send } from "lucide-react"

const topics = ["Pace", "Clarity", "Examples", "Assignments", "Other"] as const

const badgeBase = "bg-white/10 text-slate-200 border-white/10 cursor-pointer hover:bg-white/15 transition-colors"
const badgeActive = "bg-emerald-400/20 text-emerald-100 border-emerald-300/40 cursor-pointer"

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string
          theme?: "light" | "dark" | "auto"
          callback?: (token: string) => void
          "expired-callback"?: () => void
          "error-callback"?: () => void
        },
      ) => string
      reset: (widgetId?: string) => void
      remove: (widgetId?: string) => void
    }
  }
}

export default function TeachFeedbackForm() {
  const [topic, setTopic] = useState<(typeof topics)[number] | null>(null)
  const [message, setMessage] = useState("")
  const [token, setToken] = useState<string | null>(null)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)
  const widgetRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY

  useEffect(() => {
    if (!siteKey || !widgetRef.current) return

    const renderWidget = () => {
      if (!window.turnstile || !widgetRef.current || widgetIdRef.current) return
      widgetIdRef.current = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: (value) => setToken(value),
        "expired-callback": () => setToken(null),
        "error-callback": () => setToken(null),
      })
    }

    if (window.turnstile) {
      renderWidget()
      return
    }

    const existing = document.querySelector<HTMLScriptElement>('script[src*="challenges.cloudflare.com/turnstile"]')
    if (existing) {
      existing.addEventListener("load", renderWidget)
      return () => existing.removeEventListener("load", renderWidget)
    }

    const script = document.createElement("script")
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.async = true
    script.onload = renderWidget
    document.body.appendChild(script)

    return () => {
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [siteKey])

  const resetCaptcha = () => {
    setToken(null)
    if (widgetIdRef.current && window.turnstile) {
      window.turnstile.reset(widgetIdRef.current)
    }
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!accessKey || !siteKey) {
      setStatus("error")
      setError("Feedback form is not configured yet. Please try again later.")
      return
    }

    const trimmed = message.trim()
    if (trimmed.length < 20) {
      setStatus("error")
      setError("Please share a bit more detail (at least 20 characters).")
      return
    }

    if (trimmed.length > 2000) {
      setStatus("error")
      setError("Please keep feedback under 2000 characters.")
      return
    }

    const form = event.currentTarget
    const honeypot = (form.elements.namedItem("company_website") as HTMLInputElement | null)?.value
    if (honeypot) {
      setStatus("success")
      setMessage("")
      setTopic(null)
      return
    }

    if (!token) {
      setStatus("error")
      setError("Please complete the captcha before sending.")
      return
    }

    setStatus("loading")

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "Anonymous teaching feedback · IIPS DAVV",
          from_name: "Anonymous Student",
          topic: topic ?? "Not specified",
          message: trimmed,
          "cf-turnstile-response": token,
          botcheck: "",
        }),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not send feedback.")
      }

      setStatus("success")
      setMessage("")
      setTopic(null)
      resetCaptcha()
    } catch (err) {
      setStatus("error")
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
      resetCaptcha()
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-6 space-y-3">
        <p className="text-emerald-100 font-medium">Message received — thank you.</p>
        <p className="text-sm text-slate-300">
          Your note was sent anonymously. I read these carefully and use them to improve the class.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm text-emerald-200 underline-offset-4 hover:underline"
        >
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-[0.2em] text-slate-400">Optional topic</label>
        <div className="flex flex-wrap gap-2">
          {topics.map((item) => (
            <Badge
              key={item}
              className={topic === item ? badgeActive : badgeBase}
              onClick={() => setTopic((current) => (current === item ? null : item))}
            >
              {item}
            </Badge>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="feedback" className="text-xs uppercase tracking-[0.2em] text-slate-400">
          Your message
        </label>
        <textarea
          id="feedback"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={7}
          maxLength={2000}
          placeholder="What’s unclear, too fast, missing examples, or hard to follow? Be as specific as you like — no name needed."
          className="w-full resize-y rounded-2xl border border-white/10 bg-[#0f1013]/90 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 outline-none ring-emerald-300/0 transition focus:border-emerald-300/40 focus:ring-2 focus:ring-emerald-300/20"
          required
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>Anonymous · no login · no email collected</span>
          <span>{message.length}/2000</span>
        </div>
      </div>

      {/* Honeypot — leave empty */}
      <input
        type="text"
        name="company_website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div className="space-y-2">
        <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Captcha</div>
        {siteKey ? (
          <div ref={widgetRef} />
        ) : (
          <p className="text-sm text-amber-200/90">
            Captcha is not configured. Add <code className="text-amber-100">NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> to
            enable submissions.
          </p>
        )}
      </div>

      {error && <p className="text-sm text-rose-300">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading" || !accessKey || !siteKey}
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "loading" ? "Sending…" : "Send anonymously"}
      </button>
    </form>
  )
}
