"use client"

import { FormEvent, useState } from "react"
import { Loader2, Send } from "lucide-react"

const topics = ["Pace", "Clarity", "Examples", "Assignments", "Other"] as const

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
      <div role="status" className="rounded-lg border border-accent/40 bg-accent/5 p-6">
        <p className="text-lg font-semibold">Message received. Thank you.</p>
        <p className="mt-1 text-muted">
          It was sent anonymously. I read these carefully and use them to improve the class.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="link mt-4">
          Send another note
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7" noValidate>
      <fieldset>
        <legend className="font-semibold">
          Topic <span className="font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {topics.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={topic === item}
              onClick={() => setTopic((current) => (current === item ? null : item))}
              className={`min-h-10 rounded-md border px-4 text-[15px] font-medium transition-colors ${
                topic === item ? "border-accent bg-accent text-on-accent" : "bg-surface hover:border-ink/40"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="feedback" className="font-semibold">
          Your message
        </label>
        <textarea
          id="feedback"
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={7}
          maxLength={2000}
          aria-describedby="feedback-help"
          aria-invalid={status === "error"}
          placeholder="What’s unclear, too fast, missing examples, or hard to follow?"
          className="mt-3 block w-full resize-y rounded-lg border border-ink/30 bg-surface px-4 py-3 placeholder:text-muted"
          required
        />
        <div id="feedback-help" className="mt-2 flex justify-between gap-4 text-sm text-muted">
          <span>At least 20 characters</span>
          <span className="tabular-nums">{message.length}/2000</span>
        </div>
      </div>

      {/* Honeypot: bots fill this; humans never see it */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      <div role="alert">{error && <p className="font-medium text-accent">{error}</p>}</div>

      <button
        type="submit"
        disabled={status === "loading" || !accessKey}
        className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
        ) : (
          <Send className="h-4 w-4" aria-hidden />
        )}
        {status === "loading" ? "Sending…" : "Send anonymously"}
      </button>
    </form>
  )
}
