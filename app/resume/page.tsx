import Link from "next/link"
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Download,
  FileSearch,
  Github,
  GraduationCap,
  Landmark,
  Linkedin,
  Mail,
  Phone,
  Server,
  User,
  Users,
  type LucideIcon,
} from "lucide-react"
import ThemeToggle from "@/components/theme-toggle"
import { education, experience, links, patent, projects } from "@/lib/profile"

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
  { value: "8+", label: "Years of Experience" },
  { value: "10+", label: "Products Delivered" },
  { value: "550+", label: "Active Users" },
  { value: "6", label: "Engineers Led" },
]

const highlights: { icon: LucideIcon; name: string; description: string; tags: string[] }[] = [
  { icon: Users, ...projects.recruitPro },
  { icon: Landmark, ...projects.customWise },
  { icon: FileSearch, ...projects.evaluation },
  { icon: Building2, ...projects.crm },
  { icon: Server, ...projects.revenueAssistant },
]

const focus = [
  { tag: "ARCHITECTURE", text: "System design, APIs, and new products from scratch" },
  { tag: "CLOUD", text: "Cloud-native deployments, Docker, and observability" },
  { tag: "HIRING", text: "Recruitment platforms, payroll, and SEPA workflows" },
  { tag: "INTEGRATION", text: "Government and enterprise system integrations" },
  { tag: "PRODUCT", text: "Founder-led delivery from scope through launch" },
]

const recognition = [
  {
    label: "Patent",
    title: patent.title,
    detail: `Co-inventor, ${patent.number}, granted ${patent.granted}`,
    links: [
      { href: links.patent, text: "Google Patents" },
      { href: links.patentBadge, text: "Credly" },
    ],
  },
  { label: "2016", title: "GATE CSE", detail: "99.71 percentile" },
  { label: "Cert", title: "Applied Data Science with Python", detail: "Level 2" },
]

const contacts: { href: string; label: string; icon: LucideIcon }[] = [
  { href: `mailto:${links.email}`, label: "Email", icon: Mail },
  { href: `tel:${links.phone}`, label: "Phone", icon: Phone },
  { href: links.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: links.github, label: "GitHub", icon: Github },
]

const panel = "rounded-2xl border bg-surface"
const section = "mt-14 print:mt-3.5"

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})

function SectionTitle({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-2 text-lg font-semibold tracking-tight print:mb-2">
      <Icon className="h-4 w-4 text-accent" aria-hidden />
      {children}
    </h2>
  )
}

export default function ResumePage() {
  return (
    <>
      <header className="z-40 border-b md:sticky md:top-0 bg-ground/95 backdrop-blur-sm print:hidden">
        <div className="relative mx-auto max-w-5xl px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-9">
            <Link href="/" className="text-[0.9375rem] font-semibold tracking-tight hover:text-accent">
              Pranay Sanghvi
            </Link>
            <nav
              aria-label="Resume sections"
              className="flex flex-wrap items-center justify-center gap-x-4 text-sm text-muted"
            >
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="py-1 transition-colors hover:text-ink">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
          <ThemeToggle className="absolute right-2 top-1" />
        </div>
      </header>

      <main id="content" className="mx-auto max-w-[860px] px-4 pb-20 pt-14 sm:px-6 print:max-w-none print:p-0">
        <section className="text-center">
          <img
            src="/pranay-face.webp"
            alt="Pranay Sanghvi"
            width={112}
            height={112}
            className="mx-auto h-28 w-28 rounded-full bg-[#FF5C8D] print:h-16 print:w-16"
          />
          <h1 className="display mt-6 text-5xl sm:text-6xl print:mt-3 print:text-4xl">Pranay Sanghvi</h1>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 print:hidden">
            {contacts
              .filter((c) => c.label !== "Phone")
              .map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  {...external(href)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-md border bg-surface px-3 text-sm font-medium transition-colors hover:border-ink/40"
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  {label}
                </a>
              ))}
          </div>
          <p className="mt-2 hidden print:block">
            {links.email} | {links.phoneLabel} | linkedin.com/in/pranaysanghvi | thepranay.com
          </p>

          <p className="mx-auto mt-5 max-w-2xl font-medium text-accent print:mt-1 print:max-w-none">
            Senior Software Developer | Co-Founder @ Cozytech | Former Kyndryl Labs &amp; IBM GTS Labs | IIT Guwahati
          </p>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted print:mt-1">
            I lead product architecture and a team of six, building platforms for hiring, logistics, and enterprise
            teams from first sketch to launch.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 print:hidden">
            <a href={links.resumePdf} download className="btn-primary">
              <Download className="h-4 w-4" aria-hidden />
              Download PDF
            </a>
            <a href="#work" className="btn-quiet">
              See selected work
            </a>
          </div>
        </section>

        <section
          aria-label="In numbers"
          className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 print:mt-5 print:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className={`${panel} px-3 py-5 text-center print:py-1.5`}>
              <div className="text-3xl font-semibold tracking-tight print:text-xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </section>

        <section id="bio" className={`${section} print:hidden`}>
          <SectionTitle icon={User}>Short Bio</SectionTitle>
          <div className={`${panel} space-y-4 p-6 leading-relaxed`}>
            <p>
              I’m a senior software developer and co-founder of Cozytech, where I design new products from scratch and
              help existing ones grow.
            </p>
            <p>
              My work spans recruitment systems, government integrations, and enterprise tools, including RecruitPro, a
              live hiring platform with payroll and SEPA automation used by 550+ people. Before Cozytech, I built cloud
              modernization and migration systems at Kyndryl Labs and microservices at IBM GTS Labs.
            </p>
            <p>
              I have an M.Tech in Computer Science from IIT Guwahati and a B.E. in Information Technology from IET-DAVV.
              I also teach M.Tech students at IIPS DAVV: Digital Electronics in 2026, and Data Science with Python from
              January 2027.
            </p>
          </div>
        </section>

        <section id="experience" className={section}>
          <SectionTitle icon={Briefcase}>Experience</SectionTitle>
          <ol className="space-y-8 print:space-y-2.5">
            {experience.map((job) => (
              <li key={job.company} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[1.0625rem] font-semibold">
                    {job.role}, <span className="text-accent">{job.company}</span>
                  </h3>
                  <p className="text-sm text-muted">
                    {job.period}, {job.location}
                  </p>
                </div>
                <p className="mt-2 leading-relaxed print:mt-0.5 print:leading-snug">{job.summary}</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-muted print:mt-0.5 print:space-y-0 print:leading-snug">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <section id="work" className={section}>
          <SectionTitle icon={Server}>Selected Work</SectionTitle>
          <div className="grid gap-4 sm:grid-cols-2 print:grid-cols-3 print:gap-2">
            {highlights.map(({ icon: Icon, name, description, tags }) => (
              <article
                key={name}
                className={`${panel} break-inside-avoid p-5 sm:last:odd:col-span-2 print:p-2.5 print:last:odd:col-span-1`}
              >
                <h3 className="flex items-center gap-2 text-[1.0625rem] font-semibold">
                  <Icon className="h-4 w-4 text-accent" aria-hidden />
                  {name}
                </h3>
                <p className="mt-2 leading-relaxed print:mt-1 print:leading-snug">{description}</p>
                <p className="mt-3 text-sm text-muted print:mt-1">{tags.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="focus" className={`${section} print:hidden`}>
          <div className={`${panel} p-5 font-mono text-[13px] leading-6`}>
            <p>
              <span className="text-accent">$</span> cat active_work
            </p>
            <ul className="mt-2 space-y-1">
              {focus.map((item) => (
                <li key={item.tag} className="grid gap-x-4 sm:grid-cols-[7.5rem_1fr]">
                  <span className="font-semibold text-accent">{item.tag}</span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="print:grid print:grid-cols-2 print:gap-x-8">
          <section id="recognition" className={`${section} break-inside-avoid print:row-span-2`}>
            <SectionTitle icon={Award}>Recognition</SectionTitle>
            <ul className="divide-y">
              {recognition.map((item) => (
                <li key={item.title} className="grid grid-cols-[64px_1fr] gap-3 py-4 first:pt-0 print:py-1.5">
                  <div className="pt-0.5 text-sm text-muted">{item.label}</div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="mt-0.5 text-[0.9375rem] text-muted">{item.detail}</p>
                    {item.links && (
                      <p className="mt-1 flex gap-4 text-[0.9375rem] print:hidden">
                        {item.links.map((link) => (
                          <a key={link.href} href={link.href} {...external(link.href)} className="link">
                            {link.text}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section id="education" className={`${section} break-inside-avoid`}>
            <SectionTitle icon={GraduationCap}>Education</SectionTitle>
            <div className="space-y-6 print:space-y-2">
              {education.map((item) => (
                <div key={item.degree}>
                  <h3 className="text-[1.0625rem] font-semibold">{item.degree}</h3>
                  <p className="text-accent">{item.school}</p>
                  <p className="mt-0.5 text-[0.9375rem] text-muted">
                    {item.period}. {item.topics}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="teaching" className={`${section} break-inside-avoid`}>
            <SectionTitle icon={BookOpen}>Teaching</SectionTitle>
            <h3 className="text-[1.0625rem] font-semibold">Digital Electronics</h3>
            <p className="text-accent">M.Tech 1st semester, IIPS DAVV</p>
            <p className="mt-0.5 leading-relaxed text-muted">
              Aug – Dec 2026. Bringing industry practice into the classroom so students leave industry-ready.
            </p>
            <h3 className="mt-6 text-[1.0625rem] font-semibold print:mt-2">Data Science with Python</h3>
            <p className="text-accent">M.Tech 4th semester, IIPS DAVV</p>
            <p className="mt-0.5 leading-relaxed text-muted">Jan – May 2027</p>
            <p className="mt-4 print:hidden">
              <Link href="/teaching/" className="link">
                My teaching journey
              </Link>
            </p>
          </section>
        </div>

        <footer className="mt-16 flex flex-col items-center gap-4 border-t pt-8 text-[0.9375rem] text-muted print:hidden">
          <div className="flex items-center gap-3">
            {contacts.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                {...external(href)}
                aria-label={label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border bg-surface transition-colors hover:border-ink/40 hover:text-ink"
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
          <p>Pranay Sanghvi, Indore, India</p>
        </footer>
      </main>
    </>
  )
}
