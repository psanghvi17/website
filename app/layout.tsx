import type { Metadata, Viewport } from "next"
import { Baloo_2, Mukta } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"
import TeachHostRedirect from "@/components/teach-host-redirect"
import { ThemeProvider } from "@/components/theme-provider"
import { site } from "@/lib/profile"

const baloo = Baloo_2({ subsets: ["latin"], display: "swap", variable: "--font-display" })
const mukta = Mukta({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-body" })

/**
 * If one of the site's scripts fails to download before React starts, nothing on the page
 * responds and app/error.tsx never gets a chance to run. Reload once, sharing its limit.
 */
const reloadOnce = `addEventListener("error",function(e){var t=e.target;if(!t||t.tagName!=="SCRIPT"||!/\\/_next\\//.test(t.src))return;try{var k="last-auto-reload",n=Date.now();if(n-Number(sessionStorage.getItem(k)||0)>6e5){sessionStorage.setItem(k,String(n));location.reload()}}catch(_){}},true)`

const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Pranay Sanghvi, software developer and co-founder of Cozytech",
}

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml" },
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: "Pranay Sanghvi",
    images: [ogImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [ogImage.url],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffc429" },
    { media: "(prefers-color-scheme: dark)", color: "#2d193f" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${baloo.variable} ${mukta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: reloadOnce }} />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <TeachHostRedirect />
          <Navigation />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
