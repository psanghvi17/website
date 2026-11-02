"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  FileSearch,
  Github,
  GraduationCap,
  Landmark,
  Linkedin,
  Mail,
  Moon,
  Phone,
  Server,
  Sun,
  User,
  Users,
} from "lucide-react"

const nav = [
  { href: "#bio", label: "Bio" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#focus", label: "Focus" },
  { href: "#recognition", label: "Recognition" },
  { href: "#education", label: "Education" },
  { href: "#teaching", label: "Teaching" },
]

const stats = [
  { value: "9+", label: "Years of Experience" },
  { value: "10+", label: "Products Delivered" },
  { value: "550+", label: "Active Users" },
  { value: "6", label: "Engineers Led" },
]

const experience = [
  {
    period: "Nov 2022 – Present",
    company: "Cozytech",
    role: "Co-Founder",
    location: "Indore, India",
    summary:
      "Co-founded a software studio and leads delivery for hiring, logistics, and enterprise platforms.",
    points: [
      "Led a team of 6 engineers and shipped 10+ products from architecture through launch.",
      "Owns full-stack architecture with a focus on performance, reliability, and clear interfaces.",
      "Leads product delivery for recruitment, logistics, and enterprise modernization platforms.",
    ],
  },
  {
    period: "Sep 2021 – Nov 2022",
    company: "Kyndryl Labs",
    role: "Sr. Software Developer",
    location: "Indore, India",
    summary: "Cloud modernization and software-defined migration for enterprise teams.",
    points: [
      "Worked on software-defined migration and cloud modernization.",
      "Delivered cloud-native systems with attention to performance and observability.",
    ],
  },
  {
    period: "Jul 2018 – Aug 2021",
    company: "IBM GTS Labs",
    role: "Software Developer",
    location: "Indore, India",
    summary: "Built automation tools and microservices for enterprise delivery.",
    points: [
      "Designed microservices and service automation used by enterprise teams.",
      "Built migration tooling in Python against enterprise delivery standards.",
    ],
  },
]

const projects = [
  {
    name: "RecruitPro",
    icon: Users,
    description:
      "End-to-end recruitment management with payroll and SEPA automation. Live with 550+ active users.",
    tags: ["Node.js", "PostgreSQL", "Docker", "Microservices"],
  },
  {
    name: "CustomWise",
    icon: Landmark,
    description: "Customs broker integration with UK and Ireland government systems, including safety and security.",
    tags: ["SOAP", "XML", "HMRC", "Revenue Ireland"],
  },
  {
    name: "Employee Evaluation",
    icon: FileSearch,
    description: "Performance management suite with analytics-driven reporting and an admin dashboard.",
    tags: ["Express.js", "App Connect", "PostgreSQL"],
  },
  {
    name: "Architectural CRM",
    icon: Building2,
    description: "Project management and client portal for architectural firms, including attendance tracking.",
    tags: ["Node.js", "MongoDB", "Workflows"],
  },
  {
    name: "Revenue Assistant",
    icon: Server,
    description:
      "Knowledge assistant for revenue.ie: scraped and cleaned source pages, then grounded answers in a vector store.",
    tags: ["RAG", "OpenAI", "Supabase", "Embeddings"],
  },
]

const focus = [
  { tag: "ARCHITECTURE", tone: "text-violet-600 dark:text-violet-300", text: "System design, APIs, and zero-to-one product architecture" },
  { tag: "CLOUD", tone: "text-sky-600 dark:text-sky-300", text: "Cloud-native deployments, Docker, and observability" },
  { tag: "HIRING", tone: "text-emerald-600 dark:text-emerald-300", text: "Recruitment platforms, payroll, and SEPA workflows" },
  { tag: "INTEGRATION", tone: "text-amber-600 dark:text-amber-300", text: "Government and enterprise system integrations" },
  { tag: "PRODUCT", tone: "text-rose-600 dark:text-rose-300", text: "Founder-led delivery from scope through launch" },
]

const recognition = [
  {
    label: "Patent",
    title: "Application Driven Configuration of Service Management Tools",
    detail: "Patent holder",
    href: "https://www.credly.com/badges/2a3071e0-f3d2-4470-90cc-98eba8a3dcf8/linked_in_profile",
    link: "Credly",
  },
  {
    label: "2016",
    title: "GATE CSE",
    detail: "99.71 percentile",
  },
  {
    label: "Cert",
    title: "Applied Data Science with Python",
    detail: "Level 2",
  },
]

function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
    >
      {mounted && isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

function SectionTitle({ icon: Icon, children }: { icon: typeof User; children: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-2 text-[17px] font-semibold tracking-tight text-slate-900 dark:text-white">
      <Icon className="h-4 w-4 text-blue-600 dark:text-blue-400" />
      {children}
    </h2>
  )
}

export default function OnePage() {
  return (
    <div className="one-page -mt-16 min-h-[calc(100vh+4rem)] overflow-x-hidden text-slate-900 dark:text-slate-100">
      <style>{`
        .one-page {
          background-color: #f6f7f9;
          background-image:
            linear-gradient(to right, rgba(15, 23, 42, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(15, 23, 42, 0.045) 1px, transparent 1px);
          background-size: 72px 72px;
        }
        .dark .one-page {
          background-color: #0c0e12;
          background-image:
            linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px);
        }
      `}</style>

      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#f6f7f9]/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0c0e12]/90">
        <div className="relative mx-auto max-w-5xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pr-8">
            <a href="#top" className="text-sm font-bold tracking-tight text-slate-950 dark:text-white">
              Pranay Sanghvi
            </a>
            <nav aria-label="Profile sections" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-slate-500 dark:text-slate-400">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="transition hover:text-slate-950 dark:hover:text-white">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="absolute right-3 top-2">
            <ThemeButton />
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[860px] px-4 pb-20 pt-14 sm:px-6">
        <section className="relative text-center">
          <div className="pointer-events-none absolute left-1/2 top-2 h-40 w-[420px] -translate-x-1/2 text-slate-300 dark:text-slate-700" aria-hidden>
            <svg viewBox="0 0 420 160" className="h-full w-full" fill="none">
              <circle cx="70" cy="40" r="2" fill="currentColor" />
              <circle cx="140" cy="90" r="2" fill="currentColor" />
              <circle cx="210" cy="36" r="2.5" fill="currentColor" />
              <circle cx="280" cy="100" r="2" fill="currentColor" />
              <circle cx="350" cy="48" r="2" fill="currentColor" />
              <circle cx="180" cy="120" r="2" fill="currentColor" />
              <path d="M70 40 L140 90 L210 36 L280 100 L350 48 M140 90 L180 120 L280 100" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>

          <img
            src="/pranay.jpg"
            alt="Pranay Sanghvi"
            className="relative mx-auto h-28 w-28 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-[#0c0e12]"
          />

          <h1 className="relative mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            Pranay Sanghvi
          </h1>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <a
              href="https://www.linkedin.com/in/pranaysanghvi"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href="https://github.com/psanghvi17"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="mailto:sanghvipranay17@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-sm hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-blue-600 dark:text-blue-400">
            Senior Software Developer | Co-Founder @ Cozytech | Former Kyndryl Labs &amp; IBM GTS Labs | IIT Guwahati
          </p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Architecture · Cloud · Product Strategy · Hiring Systems · Integrations
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-7 text-slate-600 dark:text-slate-300">
            I lead product architecture from zero-to-one and scale platforms for hiring, logistics, and enterprise
            transformation — with a focus on performance, reliability, and clear interfaces.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
            >
              Explore selected work
              <span aria-hidden>→</span>
            </a>
            <a
              href="mailto:sanghvipranay17@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
            >
              Get in touch
            </a>
          </div>
        </section>

        <section className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-white px-3 py-5 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{stat.value}</div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.label}</div>
            </div>
          ))}
        </section>

        <section id="bio" className="mt-14 scroll-mt-24">
          <SectionTitle icon={User}>Short Bio</SectionTitle>
          <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-6 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <div className="font-serif text-4xl leading-none text-slate-300 dark:text-slate-600" aria-hidden>
              “
            </div>
            <div className="space-y-4 text-[15px] leading-7 text-slate-600 dark:text-slate-300">
              <p>
                Pranay is a senior software developer and co-founder at Cozytech. He leads product architecture from
                zero-to-one and scales existing platforms, blending engineering rigor with founder-level ownership.
              </p>
              <p>
                His work spans recruitment systems, government integrations, and enterprise tools — including RecruitPro,
                a live hiring platform with payroll and SEPA automation used by 550+ people. Before Cozytech, he built
                cloud modernization and migration systems at Kyndryl Labs and microservices at IBM GTS Labs.
              </p>
              <p>
                He holds an M.Tech in Computer Science from IIT Guwahati and a B.E. in Information Technology from
                IET-DAVV. Alongside Cozytech, he teaches Digital Electronics to M.Tech students at IIPS DAVV.
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="mt-14 scroll-mt-24">
          <SectionTitle icon={Briefcase}>Experience</SectionTitle>
          <ol className="space-y-8">
            {experience.map((job) => (
              <li key={job.company} className="relative pl-6">
                <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full border border-slate-300 bg-white dark:border-slate-600 dark:bg-[#0c0e12]" />
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {job.period}{" "}
                  <span className="text-blue-600 dark:text-blue-400">{job.company}</span>
                  <span> · {job.location}</span>
                </div>
                <h3 className="mt-1 text-[15px] font-semibold text-slate-950 dark:text-white">{job.role}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{job.summary}</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className="mt-14 scroll-mt-24">
          <SectionTitle icon={Server}>Highlights</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => {
              const Icon = project.icon
              return (
                <article
                  key={project.name}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]"
                >
                  <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 text-blue-600 dark:bg-white/5 dark:text-blue-400">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-slate-950 dark:text-white">{project.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 px-2 py-0.5 text-[11px] text-slate-500 dark:border-white/10 dark:text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="focus" className="mt-14 scroll-mt-24">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">work_console</span>
            </div>
            <div className="font-mono text-[13px] leading-6 text-slate-700 dark:text-slate-300">
              <p>
                <span className="text-emerald-600 dark:text-emerald-400">$</span> cat active_work
              </p>
              <ul className="mt-2 space-y-1">
                {focus.map((item) => (
                  <li key={item.tag}>
                    <span className={`${item.tone} font-medium`}>{item.tag}</span>{" "}
                    <span className="text-slate-600 dark:text-slate-300">{item.text}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4">
                <span className="text-emerald-600 dark:text-emerald-400">$</span> echo $CURRENT_FOCUS
              </p>
              <p className="mt-2 max-w-xl text-slate-600 dark:text-slate-300">
                Founder-led product builds grounded in architecture, cloud delivery, hiring systems, and enterprise
                integrations.
              </p>
              <p className="mt-3 text-emerald-600 dark:text-emerald-400">$ _</p>
            </div>
          </div>
        </section>

        <section id="recognition" className="mt-14 scroll-mt-24">
          <SectionTitle icon={Award}>Recognition</SectionTitle>
          <ul className="divide-y divide-slate-200/80 dark:divide-white/10">
            {recognition.map((item) => (
              <li key={item.title} className="grid grid-cols-[64px_1fr] gap-3 py-4">
                <div className="pt-0.5 text-xs text-slate-400">{item.label}</div>
                <div>
                  <div className="text-[15px] font-semibold text-slate-950 dark:text-white">{item.title}</div>
                  <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.detail}</div>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-block text-sm text-blue-600 hover:underline dark:text-blue-400"
                    >
                      {item.link}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="education" className="mt-14 scroll-mt-24">
          <SectionTitle icon={GraduationCap}>Education</SectionTitle>
          <div className="space-y-6">
            <div>
              <h3 className="text-[15px] font-semibold text-slate-950 dark:text-white">M.Tech Computer Science</h3>
              <p className="text-sm text-blue-600 dark:text-blue-400">Indian Institute of Technology, Guwahati</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">2016 – 2018 · AI, Information Retrieval, Algorithms</p>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold text-slate-950 dark:text-white">
                Bachelor of Engineering in Information Technology
              </h3>
              <p className="text-sm text-blue-600 dark:text-blue-400">IET-DAVV</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">2011 – 2015 · Algorithms, DBMS, Operating Systems</p>
            </div>
          </div>
        </section>

        <section id="teaching" className="mt-14 scroll-mt-24">
          <SectionTitle icon={BookOpen}>Teaching</SectionTitle>
          <div>
            <h3 className="text-[15px] font-semibold text-slate-950 dark:text-white">Digital Electronics</h3>
            <p className="text-sm text-blue-600 dark:text-blue-400">IIPS DAVV · M.Tech</p>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Aug – Dec 2026. Bringing industry practice into the classroom so students leave industry-ready.
            </p>
          </div>
        </section>

        <footer className="mt-16 flex flex-col items-center gap-4 border-t border-slate-200/80 pt-8 text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <a
              href="mailto:sanghvipranay17@gmail.com"
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="tel:+919127396670"
              aria-label="Phone"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/pranaysanghvi"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/psanghvi17"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 hover:text-blue-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
          <p>Pranay Sanghvi · Indore, India</p>
        </footer>
      </main>
    </div>
  )
}
