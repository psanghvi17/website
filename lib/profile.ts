/**
 * Single source of truth for everything the site says about Pranay.
 * The home page, /resume and the structured data all read from here.
 */

export const site = {
  url: "https://thepranay.com",
  title: "Pranay Sanghvi | Software developer and co-founder of Cozytech",
  description:
    "Namaste! I’m Pranay. I make software for the jobs nobody calls fun, like payroll, customs and hiring. Co-founder of Cozytech in Indore.",
}

export const links = {
  email: "sanghvipranay17@gmail.com",
  phone: "+919127396670",
  phoneLabel: "+91 91273 96670",
  linkedin: "https://www.linkedin.com/in/pranaysanghvi",
  github: "https://github.com/psanghvi17",
  cozytech: "https://cozytech.co.in/",
  patent: "https://patents.google.com/patent/US11093239B1/en",
  patentBadge: "https://www.credly.com/badges/2a3071e0-f3d2-4470-90cc-98eba8a3dcf8/linked_in_profile",
  resumePdf: "/pranay-sanghvi-resume.pdf",
}

export const experience = [
  {
    period: "Nov 2022 – Present",
    company: "Cozytech",
    role: "Co-Founder",
    location: "Indore, India",
    summary: "Co-founded a software studio and lead delivery for hiring, logistics, and enterprise platforms.",
    points: [
      "Led a team of 6 engineers and shipped 10+ products from architecture through launch.",
      "Own full-stack architecture with a focus on performance, reliability, and clear interfaces.",
      "Lead product delivery for recruitment, logistics, and enterprise modernization platforms.",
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

export const projects = {
  recruitPro: {
    name: "RecruitPro",
    description: "End-to-end recruitment management with payroll and SEPA automation. Live with 550+ active users.",
    tags: ["Node.js", "PostgreSQL", "Docker", "Microservices"],
  },
  customWise: {
    name: "CustomWise",
    description: "Customs broker integration with UK and Ireland government systems, including safety and security.",
    tags: ["SOAP", "XML", "HMRC", "Revenue Ireland"],
  },
  evaluation: {
    name: "Employee Evaluation",
    description: "Performance management suite with analytics-driven reporting and an admin dashboard.",
    tags: ["Express.js", "App Connect", "PostgreSQL"],
  },
  crm: {
    name: "Architectural CRM",
    description: "Project management and client portal for architectural firms, including attendance tracking.",
    tags: ["Node.js", "MongoDB", "Workflows"],
  },
  revenueAssistant: {
    name: "Revenue Assistant",
    description:
      "Knowledge assistant for revenue.ie: scraped and cleaned source pages, then grounded answers in a vector store.",
    tags: ["RAG", "OpenAI", "Supabase", "Embeddings"],
  },
}

export const education = [
  {
    degree: "M.Tech Computer Science",
    school: "Indian Institute of Technology, Guwahati",
    period: "2016 – 2018",
    topics: "AI, Information Retrieval, Algorithms",
  },
  {
    degree: "Bachelor of Engineering in Information Technology",
    school: "IET-DAVV",
    period: "2011 – 2015",
    topics: "Algorithms, DBMS, Operating Systems",
  },
]

export const teaching = {
  digitalElectronics: {
    course: "Digital Electronics",
    months: "Aug – Dec",
    year: "2026",
    place: "M.Tech 1st semester, IIPS DAVV",
    notebooks: false, // whether assignments can be .ipynb files as well as PDFs
  },
  dataScience: {
    course: "Data Science with Python",
    months: "Jan – May",
    year: "2027",
    place: "M.Tech 4th semester, IIPS DAVV",
    notebooks: true,
  },
}

/**
 * The web app URL of google-apps-script/assignments.gs, ending in /exec. Setup steps are in that file.
 * While this is empty, /teach/submit/ says submissions aren't open and nothing links to it.
 */
export const assignmentsUrl: string =
  "https://script.google.com/macros/s/AKfycbxI3WDvx5Zb9AtBzs4R6hlzk4FgS6BPSJSMZ5NLKUQDH821Odg_qRiX_DPb7cGLFJdV/exec"

export const patent = {
  number: "US 11,093,239 B1",
  title: "Application Driven Configuration of Service Management Tools",
  granted: "August 17, 2021",
}
