"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard access can be blocked; the address itself is still a mailto link.
    }
  }

  const Icon = copied ? Check : Copy

  return (
    <button type="button" onClick={copy} className="btn-quiet min-w-[9.5rem]">
      <Icon className="h-4 w-4" aria-hidden />
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  )
}
