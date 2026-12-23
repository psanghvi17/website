"use client"

import { Cloud, GradCap, Hills, Mug, Robot } from "@/components/illustrations"
import Road, { type Stop } from "@/components/road"
import { links } from "@/lib/profile"

/** A career as a road trip. */

const stops: Stop[] = [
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

export default function Journey() {
  return <Road stops={stops} end={{ href: "#contact", label: "Next stop: your idea?" }} />
}
