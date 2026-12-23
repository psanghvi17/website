"use client"

import { Chip, Snake } from "@/components/illustrations"
import Road, { type Stop } from "@/components/road"
import { teaching } from "@/lib/profile"

const { digitalElectronics, dataScience } = teaching

/** The courses, in order. Add the next one to the end. */
const stops: Stop[] = [
  {
    months: digitalElectronics.months,
    year: digitalElectronics.year,
    title: digitalElectronics.course,
    place: digitalElectronics.place,
    body: "Bringing industry practice into the classroom, so students leave industry-ready.",
    Art: Chip,
  },
  {
    months: dataScience.months,
    year: dataScience.year,
    title: dataScience.course,
    place: dataScience.place,
    body: "I have a certificate in this one. Now I get to stand on the other side of the desk.",
    Art: Snake,
  },
]

export default function TeachingJourney() {
  return <Road chalk stops={stops} heading="h2" end={{ href: "/#career", label: "See my career road" }} />
}
