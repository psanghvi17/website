"use client"

import { useRef, useState } from "react"
import { Hand } from "lucide-react"

const replies = ["High five!", "Nice one!", "Again!", "You’re good at this", "Best day ever"]
const colors = ["#FF5C8D", "#3FA9F5", "#1FA971", "#FFC429", "#7C4DFF"]

/** A button with no purpose other than a high five. */
export default function HighFive({ className = "" }: { className?: string }) {
  const button = useRef<HTMLButtonElement>(null)
  const [count, setCount] = useState(0)

  const slap = () => {
    setCount((c) => c + 1)
    if (!button.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    button.current.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.18) rotate(-12deg)" }, { transform: "scale(1)" }],
      { duration: 320, easing: "ease-out" },
    )

    const { left, top, width, height } = button.current.getBoundingClientRect()
    for (let i = 0; i < 28; i++) {
      const bit = document.createElement("span")
      const size = 7 + Math.random() * 8
      Object.assign(bit.style, {
        position: "fixed",
        left: `${left + width / 2}px`,
        top: `${top + height / 2}px`,
        width: `${size}px`,
        height: `${size * (Math.random() > 0.5 ? 1 : 0.5)}px`,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        background: colors[i % colors.length],
        pointerEvents: "none",
        zIndex: "60",
      })
      document.body.appendChild(bit)
      const angle = Math.random() * Math.PI * 2
      const reach = 70 + Math.random() * 130
      const x = Math.cos(angle) * reach
      const y = Math.sin(angle) * reach - 60
      bit
        .animate(
          [
            { transform: "translate(-50%, -50%)", opacity: 1 },
            { transform: `translate(${x}px, ${y}px) rotate(240deg)`, opacity: 1, offset: 0.55 },
            { transform: `translate(${x * 1.15}px, ${y + 170}px) rotate(540deg)`, opacity: 0 },
          ],
          { duration: 1100 + Math.random() * 500, easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
        )
        .finished.finally(() => bit.remove())
    }
  }

  return (
    <button
      ref={button}
      type="button"
      onClick={slap}
      className={`inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-5 text-[17px] font-bold text-[#2A1736] transition-transform hover:rotate-3 ${className}`}
    >
      <Hand className="h-5 w-5" aria-hidden />
      <span aria-live="polite">{count === 0 ? "High five?" : replies[(count - 1) % replies.length]}</span>
    </button>
  )
}
