"use client"

import { FormEvent, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Loader2, Send } from "lucide-react"

const topics = ["Pace", "Clarity", "Examples", "Assignments", "Other"] as const

const badgeBase = "bg-foreground/10 text-foreground/80 border-border cursor-pointer hover:bg-foreground/15 transition-colors"
const badgeActive = "bg-emerald-400/20 text-emerald-800 dark:text-emerald-100 border-emerald-300/40 cursor-pointer"

export default function TeachFeedbackForm() {
  const [topic, setTopic] = useState<(typeof topics)[number] | null>(null)
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)

    if (!accessKey) {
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
    const honeypot = (form.elements.namedItem("botcheck") as HTMLInputElement | null)?.value?.trim()
    // Only treat as spam if a bot filled the hidden field
    if (honeypot) {
      setStatus("success")
      setMessage("")
      setTopic(null)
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
    } catch (err) {
      setStatus("error")
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-300/30 bg-emerald-400/10 p-6 space-y-3">
        <p className="text-emerald-800 dark:text-emerald-100 font-medium">Message received — thank you.</p>
        <p className="text-sm text-muted-foreground">
          Your note was sent anonymously. I read these carefully and use them to improve the class.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm text-emerald-700 dark:text-emerald-200 underline-offset-4 hover:underline"
        >
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="space-y-3">
        <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Optional topic</label>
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
        <label htmlFor="feedback" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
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
          className="w-full resize-y rounded-2xl border border-border bg-muted/90 px-4 py-3 text-sm text-foreground placeholder:text-foreground0 outline-none ring-emerald-300/0 transition focus:border-emerald-300/40 focus:ring-2 focus:ring-emerald-300/20"
          required
        />
        <div className="flex justify-between text-xs text-foreground0">
          <span>Anonymous · no login · no email collected</span>
          <span>{message.length}/2000</span>
        </div>
      </div>

      {/* Honeypot — bots fill this; humans never see it */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {error && <p className="text-sm text-rose-300">{error}</p>}

      <button
        type="submit"
        disabled={status === "loading" || !accessKey}
        className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === "loading" ? "Sending…" : "Send anonymously"}
      </button>
    </form>
  )
}
