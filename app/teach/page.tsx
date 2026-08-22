import type { Metadata } from "next"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, FolderOpen, Shield, Sparkles } from "lucide-react"
import TeachFeedbackForm from "@/components/teach-feedback-form"

const COURSE_MATERIALS_URL =
  "https://drive.google.com/drive/folders/1kK0EpMYsvIt4DCqGm0Fcfd9jBqXmsPfo?usp=sharing"

export const metadata: Metadata = {
  title: "Anonymous teaching feedback | Pranay Sanghvi",
  description:
    "Privately share what’s hard to follow in Digital Electronics — anonymous notes for M.Tech students at IIPS DAVV.",
  robots: {
    index: false,
    follow: false,
  },
}

const cardBase =
  "border-border bg-card/95 text-card-foreground backdrop-blur shadow-[0_18px_50px_rgba(0,0,0,0.08)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)]"

export default function TeachFeedbackPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-400/20 blur-[120px] animate-glow" />
        <div className="pointer-events-none absolute top-16 right-8 h-48 w-48 rounded-full bg-amber-300/15 blur-[100px] animate-float-slow" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(15,23,42,0.05),transparent_55%)] dark:bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.06),transparent_55%)]" />

        <div className="relative mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
          <section className="space-y-5 animate-fade-in">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-200">
              <Sparkles className="h-4 w-4" />
              IIPS DAVV · Digital Electronics
            </div>
            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl leading-tight text-foreground">
                Tell me what’s not working
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground max-w-xl">
                Anonymous notes for this course only. No name, no email, no tracking — just honest feedback so I can
                teach better.
              </p>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-foreground/[0.03] px-4 py-3 text-sm text-muted-foreground">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-200" />
              <p>
                Messages go straight to my inbox. Please keep it constructive and about the class — no name or email is
                collected.
              </p>
            </div>
            <a
              href={COURSE_MATERIALS_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-foreground/[0.03] px-4 py-3 transition hover:border-emerald-500/30 hover:bg-emerald-500/5"
            >
              <div className="flex items-start gap-3 min-w-0">
                <FolderOpen className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-200" />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-foreground">Course materials</div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Slides and PDFs used in class — updated as we go.
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
            </a>
          </section>

          <Card className={`${cardBase} animate-fade-in`} style={{ animationDelay: "120ms" }}>
            <CardContent className="p-6 sm:p-8">
              <TeachFeedbackForm />
            </CardContent>
          </Card>

          <p className="text-center text-xs text-muted-foreground animate-fade-in" style={{ animationDelay: "200ms" }}>
            Aug–Dec 2026 session · teach.thepranay.com
          </p>
        </div>
      </div>
    </div>
  )
}
