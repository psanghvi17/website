import type { Metadata } from "next"
import Link from "next/link"
import { Rickshaw } from "@/components/illustrations"

export const metadata: Metadata = { title: "Page not found | Pranay Sanghvi" }

export default function NotFound() {
  return (
    <main id="content" className="wrap py-24 md:py-32">
      <Rickshaw className="mb-8 w-52" />
      <h1 className="display text-5xl md:text-6xl">Oops, wrong turn</h1>
      <p className="mt-5 max-w-[34rem] text-lg text-muted">
        There’s no page at this address. Hop back in and I’ll drop you at the home page.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Take me home
      </Link>
    </main>
  )
}
