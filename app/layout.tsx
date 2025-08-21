import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "EcoImpact - Carbon Footprint Calculator",
  description:
    "Calculate CO₂ emissions saved by recycling and waste diversion. Make a positive impact in your community with our comprehensive environmental impact calculator.",
  keywords: [
    "carbon footprint",
    "CO2 calculator",
    "environmental impact",
    "recycling calculator",
    "sustainability",
    "waste diversion",
    "emission factors",
  ],
  authors: [{ name: "EcoImpact Team" }],
  creator: "EcoImpact",
  publisher: "EcoImpact",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ecoimpact.example.com",
    siteName: "EcoImpact",
    title: "EcoImpact - Carbon Footprint Calculator",
    description:
      "Calculate CO₂ emissions saved by recycling and waste diversion. Make a positive impact in your community.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "EcoImpact Carbon Footprint Calculator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoImpact - Carbon Footprint Calculator",
    description:
      "Calculate CO₂ emissions saved by recycling and waste diversion. Make a positive impact in your community.",
    images: ["/og-image.png"],
    creator: "@ecoimpact",
  },
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#16a34a" },
    { media: "(prefers-color-scheme: dark)", color: "#22c55e" },
  ],
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
html {
  font-family: ${inter.style.fontFamily};
  --font-sans: ${inter.variable};
  --font-serif: ${poppins.variable};
}
        `}</style>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
