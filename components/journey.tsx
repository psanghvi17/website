"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { Cloud, GradCap, Hills, Mug, Rickshaw, Robot } from "@/components/illustrations"
import { links } from "@/lib/profile"

/** A career as a road trip. The rickshaw drives down it as the page scrolls. */

const stops: { year: string; title: string; place: string; body: ReactNode; Art: typeof Cloud }[] = [
  {
    year: "2011",
    title: "Learned how computers think",
    place: "B.E. in Information Technology, IET-DAVV",
    body: "Four years of algorithms, databases and operating systems, right here in Indore.",
    Art: GradCap,
  },
  {
    year: "2016",
    title: "Packed my bags for IIT Guwahati",
    place: "M.Tech in Computer Science",
    body: "Scored 99.71 percentile in GATE, then spent two years with AI, information retrieval and more algorithms.",
    Art: Hills,
  },
  {
    year: "2018",
    title: "Taught machines the boring bits",
    place: "Software Developer, IBM GTS Labs",
    body: (
      <>
        Built automation and migration tools so people didn’t have to do it by hand. Picked up{" "}
        <a href={links.patent} target="_blank" rel="noreferrer" className="link">
          a patent
        </a>{" "}
        along the way.
      </>
    ),
    Art: Robot,
  },
  {
    year: "2021",
    title: "Moved big things to the cloud",
    place: "Sr. Software Developer, Kyndryl Labs",
    body: "Helped enterprise teams migrate and modernize their systems.",
    Art: Cloud,
  },
  {
    year: "2022",
    title: "Started a studio of my own",
    place: "Co-founder, Cozytech",
    body: "Six engineers and more than ten launches later, I’m still having a great time.",
    Art: Mug,
  },
]

type Point = { x: number; y: number }

function roadThrough(points: Point[]) {
  return points.slice(1).reduce((d, p, i) => {
    const previous = points[i]
    const middle = (previous.y + p.y) / 2
    return `${d}C${previous.x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`
  }, `M${points[0].x} ${points[0].y}`)
}

export default function Journey() {
  const box = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const rider = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const [road, setRoad] = useState({ d: "", end: 0, width: 0, height: 0, markers: [] as Point[] })

  // Lay the road through the stops, whatever size they turn out to be.
  useEffect(() => {
    const element = box.current
    if (!element) return

    const measure = () => {
      const { width, height } = element.getBoundingClientRect()
      // Same breakpoint as the two-column layout below, so the road always runs between the cards.
      const wide = window.matchMedia("(min-width: 1024px)").matches
      const markers = Array.from(element.querySelectorAll<HTMLElement>("[data-stop]")).map((stop, i) => ({
        x: wide ? width * (i % 2 ? 0.44 : 0.56) : i % 2 ? 24 : 44,
        y: stop.offsetTop + stop.offsetHeight / 2,
      }))
      const middle = wide ? width / 2 : 34
      const sign = element.querySelector<HTMLElement>("[data-road-end]")!
      const end = wide ? sign.offsetTop - 30 : sign.offsetTop + sign.offsetHeight / 2
      setRoad({
        d: roadThrough([{ x: middle, y: wide ? 44 : 24 }, ...markers, { x: middle, y: end }]),
        end,
        width,
        height,
        markers,
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // Drive.
  useEffect(() => {
    const line = path.current
    const vehicle = rider.current
    const element = box.current
    if (!road.d || !line || !vehicle || !element) return

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const total = line.getTotalLength()
    let facing = 1
    let heading = 1 // 1 while scrolling down the road, -1 on the way back up
    let lastY = 0
    let frame = 0

    // The road only ever goes down, so its length can be searched by height.
    const pointAt = (y: number) => {
      let low = 0
      let high = total
      for (let i = 0; i < 16; i++) {
        const middle = (low + high) / 2
        if (line.getPointAtLength(middle).y < y) low = middle
        else high = middle
      }
      return line.getPointAtLength(low)
    }

    const place = () => {
      frame = 0
      const lastStop = road.markers[road.markers.length - 1].y
      const wanted = still ? lastStop : window.innerHeight * 0.55 - element.getBoundingClientRect().top
      const y = Math.max(125, Math.min(road.end, wanted))
      if (Math.abs(y - lastY) > 3) {
        if (lastY) heading = Math.sign(y - lastY)
        lastY = y
      }
      const here = pointAt(y)
      const drift = pointAt(y + 12).x - here.x
      if (Math.abs(drift) > 0.6) facing = Math.sign(drift) * heading
      const tilt = Math.max(-10, Math.min(10, drift * 0.8))
      vehicle.style.transform = `translate(${here.x}px, ${here.y}px) translate(-50%, -88%) rotate(${tilt}deg)`
      if (body.current) body.current.style.transform = `scaleX(${facing})`
      vehicle.style.opacity = "1"
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }

    place()
    if (still) return
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [road])

  return (
    <div ref={box} className="relative pb-16 lg:pb-20">
      <svg
        aria-hidden
        width={road.width}
        height={road.height}
        className="absolute inset-0 overflow-visible"
        fill="none"
      >
        <path
          ref={path}
          d={road.d}
          strokeLinecap="round"
          className="stroke-road [stroke-width:34] lg:[stroke-width:58]"
        />
        <path d={road.d} stroke="#FFC429" strokeWidth="3.5" strokeDasharray="16 16" />
        {road.markers.map((m) => (
          <circle key={m.y} cx={m.x} cy={m.y} r="9" fill="#FF5C8D" stroke="#fff" strokeWidth="4" />
        ))}
      </svg>

      <ol className="relative space-y-12 pb-12 pt-20 lg:space-y-10 lg:pb-24 lg:pt-16">
        {stops.map(({ year, title, place, body, Art }, i) => (
          <li
            key={year}
            data-stop
            className="grid items-center pl-[84px] lg:grid-cols-[38%_38%] lg:justify-between lg:pl-0"
          >
            <div className={`rounded-3xl bg-ground p-6 lg:p-7 ${i % 2 ? "lg:order-2" : ""}`}>
              <div className="mb-3 flex items-center gap-3 lg:hidden">
                <Art className="h-14 w-[4.25rem]" />
                <span className="display text-4xl text-accent">{year}</span>
              </div>
              <h3 className="display text-[1.75rem] leading-[1.05] lg:text-3xl">{title}</h3>
              <p className="mt-2 font-bold text-accent">{place}</p>
              <p className="mt-2 text-lg leading-relaxed">{body}</p>
            </div>
            <div
              aria-hidden
              className={`hidden items-center gap-5 lg:flex ${i % 2 ? "justify-end" : "justify-start pl-8"} ${i % 2 ? "pr-8" : ""}`}
            >
              <Art className="h-28 w-32" />
              <span className="display text-7xl lg:text-8xl">{year}</span>
            </div>
          </li>
        ))}
      </ol>

      <div data-road-end className="relative ml-[84px] w-fit lg:mx-auto">
        <a href="#contact" className="btn-primary">
          Next stop: your idea?
        </a>
      </div>

      <div
        ref={rider}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 w-[82px] opacity-0 will-change-transform lg:w-[158px]"
      >
        <div ref={body} className="transition-transform duration-300 motion-reduce:transition-none">
          <div className="rickshaw-bounce">
            <Rickshaw className="w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
