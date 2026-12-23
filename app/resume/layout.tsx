import type { Metadata } from "next"

const title = "Resume | Pranay Sanghvi"
const description =
  "One-page profile for Pranay Sanghvi, co-founder and senior software developer building hiring, logistics, and enterprise platforms."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/resume/" },
  openGraph: { title, description, url: "/resume/", images: ["/og.png"], type: "profile" },
}

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children
}
