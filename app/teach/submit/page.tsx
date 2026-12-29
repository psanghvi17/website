import type { Metadata } from "next"
import Link from "next/link"
import AssignmentForm from "@/components/assignment-form"

const title = "Submit an assignment | Pranay Sanghvi"
const description = "Upload your assignment as a PDF. For Pranay’s students at IIPS DAVV."

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: "/teach/submit/", siteName: "Pranay Sanghvi", type: "website" },
  twitter: { card: "summary", title, description, images: [] },
  robots: { index: false, follow: false },
}

export default function SubmitAssignmentPage() {
  return (
    <main id="content" className="mx-auto max-w-2xl px-5 py-12 sm:px-8 sm:py-16">
      <p className="font-medium text-accent">For all my students at IIPS DAVV</p>
      <h1 className="display mt-2 text-5xl sm:text-6xl">Submit your assignment</h1>
      <p className="mt-5 text-lg leading-relaxed text-muted">
        Upload it as a PDF and it goes straight to me. Unlike{" "}
        <Link href="/teach/" className="link">
          class feedback
        </Link>
        , this one has your name on it.
      </p>

      <div className="mt-10">
        <AssignmentForm />
      </div>
    </main>
  )
}
