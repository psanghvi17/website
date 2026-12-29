import type { Metadata } from "next"
import Link from "next/link"
import TeachingJourney from "@/components/teaching-journey"
import { assignmentsUrl } from "@/lib/profile"

const title = "Teaching journey | Pranay Sanghvi"
const description =
  "The courses Pranay Sanghvi teaches: Digital Electronics in 2026 and Data Science with Python in 2027."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/teaching/" },
  openGraph: { title, description, url: "/teaching/", images: ["/og.png"], type: "website" },
}

export default function TeachingPage() {
  return (
    <main id="content" className="flex min-h-[calc(100vh-4rem)] flex-col bg-board text-white">
      <div className="wrap pt-12 md:pt-14">
        <h1 className="display text-center text-5xl md:text-7xl">My teaching journey</h1>
        <p className="mx-auto mb-6 mt-4 max-w-[34rem] text-center text-xl">
          One semester at a time. In my class?{" "}
          <Link href="/teach/" className="underline decoration-2 underline-offset-4">
            Tell me how it’s going
          </Link>
          {assignmentsUrl && (
            <>
              {" "}
              or{" "}
              <Link href="/teach/submit/" className="underline decoration-2 underline-offset-4">
                submit an assignment
              </Link>
            </>
          )}
          .
        </p>
        <TeachingJourney />
      </div>
      {/* The ledge under the blackboard, with chalk and a duster */}
      <div aria-hidden className="mt-auto h-5 bg-[#B97A3D]">
        <div className="wrap relative flex gap-3">
          <span className="-mt-2 h-2 w-12 rounded-full bg-white" />
          <span className="-mt-2 h-2 w-8 rounded-full bg-[#FFB8CD]" />
          <span className="-mt-2 h-2 w-10 rounded-full bg-[#FFD666]" />
          <span className="-mt-6 ml-auto h-6 w-20 rounded-t-md border-b-8 border-[#E9DDF2] bg-[#8A5526]" />
        </div>
      </div>
    </main>
  )
}
