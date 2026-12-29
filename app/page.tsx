import Link from "next/link"
import { ArrowUpRight, Mail } from "lucide-react"
import CopyEmail from "@/components/copy-email"
import HighFive from "@/components/high-five"
import { Customs, House, Payday, Questions, Reviews } from "@/components/illustrations"
import Journey from "@/components/journey"
import { education, links, patent, projects, site } from "@/lib/profile"

export const metadata = { alternates: { canonical: "/" } }

const work = [
  {
    title: "Payday, minus the headache",
    name: projects.recruitPro.name,
    body: "takes a recruitment firm from hiring someone to timesheets, SEPA payroll and the client’s invoice. More than 550 people use it.",
    tags: projects.recruitPro.tags,
    demo: "recruitpro",
    Art: Payday,
    color: "bg-sun",
    size: "lg:col-span-3",
  },
  {
    title: "Customs forms that behave",
    name: projects.customWise.name,
    body: "lets customs brokers get on with their day while it does the talking to the UK and Irish government systems.",
    tags: projects.customWise.tags,
    demo: "customwise",
    Art: Customs,
    color: "bg-sky",
    size: "lg:col-span-3",
  },
  {
    title: "Tax questions, answered",
    name: projects.revenueAssistant.name,
    body: "looks through the guidance on revenue.ie so you don’t have to, then answers from what it finds.",
    tags: projects.revenueAssistant.tags,
    demo: "revenue-assistant",
    Art: Questions,
    color: "bg-rose",
    size: "lg:col-span-2",
  },
  {
    title: "Reviews without the dread",
    name: projects.evaluation.name,
    body: "tracks performance in one dashboard and puts the reports together for you.",
    tags: projects.evaluation.tags,
    demo: "evaulate",
    Art: Reviews,
    color: "bg-leaf",
    size: "lg:col-span-2",
  },
  {
    title: "A happy home for architects",
    name: projects.crm.name,
    body: "keeps projects and attendance in one place, and gives clients a portal of their own.",
    tags: projects.crm.tags,
    demo: "architectural-crm",
    Art: House,
    color: "bg-lilac",
    size: "md:col-span-2 lg:col-span-2",
  },
]

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pranay Sanghvi",
  url: site.url,
  image: `${site.url}/pranay.jpg`,
  jobTitle: "Co-founder and senior software developer",
  email: `mailto:${links.email}`,
  worksFor: { "@type": "Organization", name: "Cozytech", url: links.cozytech },
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressLocality: "Indore", addressCountry: "IN" },
  sameAs: [links.linkedin, links.github],
}

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="link">
      {children}
    </a>
  )
}

/** The wavy bottom edge of a section, drawn in the colour of the next one. */
function Wave({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 1440 70"
      preserveAspectRatio="none"
      aria-hidden
      className={`-mb-px block h-9 w-full md:h-16 ${className}`}
    >
      <path d="M0 40C120 0 240 0 360 34S600 74 720 40S960 0 1080 34S1320 74 1440 34V71H0Z" fill="currentColor" />
    </svg>
  )
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />

      <main id="content">
        <section className="overflow-hidden bg-hero">
          <div className="wrap grid items-center gap-10 pb-10 pt-8 md:grid-cols-[1.15fr_1fr] md:gap-8 md:pb-6">
            <div>
              <h1 className="display text-[4rem] leading-[0.92] text-hero-title sm:text-8xl md:text-[4.4rem] lg:text-[6.4rem] xl:text-[7.25rem]">
                Namaste! I’m Pranay.
              </h1>
              <p className="mt-6 max-w-[31rem] text-xl leading-relaxed md:text-[1.4rem]">
                I make software for the jobs nobody calls fun, like payroll, customs forms and hiring. Somebody has to
                enjoy it, and luckily I do.
              </p>
              <p className="mt-3 max-w-[31rem] text-lg leading-relaxed">
                I co-founded{" "}
                <a
                  href={links.cozytech}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline decoration-2 underline-offset-4"
                >
                  Cozytech
                </a>
                , a software studio in Indore. Before that, IBM and Kyndryl.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`mailto:${links.email}`} className="btn-primary">
                  <Mail className="h-5 w-5" aria-hidden />
                  Say hello
                </a>
                <Link href="/resume/" className="btn-quiet">
                  See my resume
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[440px]">
              <img
                src="/pranay-960.webp"
                srcSet="/pranay-480.webp 480w, /pranay-960.webp 960w"
                sizes="(min-width: 768px) 440px, 90vw"
                width={960}
                height={960}
                alt="Pranay Sanghvi smiling with his arms crossed, wearing glasses and a black T-shirt"
                fetchPriority="high"
                className="aspect-square w-full rounded-full bg-[#FF5C8D]"
              />
              <HighFive className="absolute bottom-[5%] right-0 -rotate-3" />
            </div>
          </div>
          <Wave className="text-sky" />
        </section>

        <section id="career" className="bg-sky">
          <div className="wrap pt-12 md:pt-14">
            <h2 className="display text-center text-5xl md:text-7xl">The road so far</h2>
            <p className="mx-auto mb-6 mt-4 max-w-[34rem] text-center text-xl">
              Hop in. It’s a short ride and I’m driving.
            </p>
            <Journey />
          </div>
        </section>

        <section id="work">
          <div className="wrap py-16 md:py-24">
            <h2 className="display text-5xl md:text-7xl">Built with my team</h2>
            <p className="mt-4 max-w-[36rem] text-xl text-muted">
              I lead the architecture at Cozytech, plus a team of six very patient engineers. Here are five of the
              ten-plus products we’ve shipped, each with a little demo you can play with.
            </p>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
              {work.map(({ title, name, body, tags, demo, Art, color, size }) => (
                <article key={name} className={`group flex flex-col rounded-[2rem] p-7 ${color} ${size}`}>
                  <div className="flex items-center gap-4 md:block">
                    <Art className="h-20 w-24 shrink-0 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105 motion-reduce:transform-none md:h-40 md:w-auto md:max-w-full" />
                    <h3 className="display text-[1.75rem] md:mt-6 md:text-4xl">{title}</h3>
                  </div>
                  <p className="mt-3 max-w-[30rem] text-lg leading-relaxed">
                    <strong>{name}</strong> {body}
                  </p>
                  <p className="pt-4">{tags.join(", ")}</p>
                  <p className="mt-auto pt-4 font-bold">
                    <a
                      href={`${links.cozytech}#${demo}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline decoration-2 underline-offset-4"
                    >
                      Try the demo<span className="sr-only"> of {name}</span>
                      <ArrowUpRight className="h-5 w-5" aria-hidden />
                    </a>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="more" className="bg-surface">
          <div className="wrap py-16 md:py-20">
            <h2 className="display text-5xl md:text-6xl">Also true</h2>
            <div className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-3">
              <div>
                <h3 className="display text-3xl">I’m on a patent</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  Six of us at IBM worked out how an app can set up its own backups and monitoring.{" "}
                  <External href={links.patent}>{patent.number}</External>, granted in 2021.
                </p>
              </div>
              <div>
                <h3 className="display text-3xl">I’m a foodie</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  Living in Indore helped me realise it. The city doesn’t leave you much choice. If you’re ever in town,
                  let’s talk over food.
                </p>
              </div>
              <div>
                <h3 className="display text-3xl">I teach a little</h3>
                <p className="mt-2 text-lg leading-relaxed">
                  Digital Electronics in 2026, then Data Science with Python in 2027. Here’s{" "}
                  <Link href="/teaching/" className="link">
                    my teaching journey
                  </Link>
                  , and a place for{" "}
                  <Link href="/teach/" className="link">
                    student feedback
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-hero">
          <div className="wrap py-16 text-center md:py-24">
            <h2 className="display text-6xl text-hero-title md:text-8xl">Come say hi!</h2>
            <p className="mx-auto mt-4 max-w-[32rem] text-xl">
              Got an idea, a knotty problem or a good joke? All three are welcome.
            </p>
            <a
              href={`mailto:${links.email}`}
              className="display mx-auto mt-8 block w-fit max-w-full text-[clamp(1.45rem,6.4vw,3.5rem)] underline decoration-[3px] underline-offset-[0.16em]"
            >
              {links.email}
            </a>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 text-lg font-bold">
              <CopyEmail email={links.email} />
              {[
                { href: links.linkedin, label: "LinkedIn" },
                { href: links.github, label: "GitHub" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                >
                  {item.label}
                  <ArrowUpRight className="h-5 w-5" aria-hidden />
                </a>
              ))}
              <a href={`tel:${links.phone}`} className="underline-offset-4 hover:underline">
                {links.phoneLabel}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-hero">
        <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 pb-7">
          <span>Pranay Sanghvi, Indore, India</span>
          <a href="#content" className="underline-offset-4 hover:underline">
            Back to top
          </a>
        </div>
      </footer>
    </>
  )
}
