import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, FileUp, FolderOpen } from "lucide-react"
import TeachFeedbackForm from "@/components/teach-feedback-form"
import { assignmentsUrl } from "@/lib/profile"

const COURSE_MATERIALS_URL = "https://drive.google.com/drive/folders/1kK0EpMYsvIt4DCqGm0Fcfd9jBqXmsPfo?usp=sharing"

const title = "Anonymous teaching feedback | Pranay Sanghvi"
const description =
  "Privately share what’s hard to follow in class. Anonymous notes from Pranay’s students at IIPS DAVV."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/teach/", siteName: "Pranay Sanghvi", type: "website" },
  twitter: { card: "summary", title, description, images: [] },
  robots: {
    index: false,
    follow: false,
  },
}

export default function TeachFeedbackPage() {
  return (
    <main id="content" className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="font-medium text-accent">For all my students at IIPS DAVV</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Tell me what’s not working</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Your note comes straight to my inbox without your name or email. Keep it constructive and about the class, and
        I’ll use it to teach better.
      </p>

      <div className="mt-10">
        <TeachFeedbackForm />
      </div>

      <a
        href={COURSE_MATERIALS_URL}
        target="_blank"
        rel="noreferrer"
        className="mt-12 flex items-center gap-4 rounded-lg border bg-surface px-5 py-4 transition-colors hover:border-ink/40"
      >
        <FolderOpen className="h-5 w-5 shrink-0 text-accent" aria-hidden />
        <span className="flex-1">
          <span className="block font-semibold">Course materials</span>
          <span className="block text-[15px] text-muted">Slides and PDFs used in class</span>
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted" aria-hidden />
      </a>

      {assignmentsUrl && (
        <Link
          href="/teach/submit/"
          className="mt-4 flex items-center gap-4 rounded-lg border bg-surface px-5 py-4 transition-colors hover:border-ink/40"
        >
          <FileUp className="h-5 w-5 shrink-0 text-accent" aria-hidden />
          <span className="flex-1">
            <span className="block font-semibold">Submit an assignment</span>
            <span className="block text-[15px] text-muted">Upload your file, with your name on it</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-muted" aria-hidden />
        </Link>
      )}
    </main>
  )
}
