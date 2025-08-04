import type React from "react"
import type { Metadata } from "next"
import { Inter, Montserrat } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Elite Spaces - Luxury Living Starts Here | Real Estate, Interior Design & Financial Services",
  description:
    "Transform your vision into reality with Elite Spaces. Premier provider of Real Estate Services, Interior Solutions, and Financial Services. Expert advice, innovative solutions, and exceptional value.",
  keywords:
    "elite spaces, luxury real estate, interior design, financial services, property investment, home loans, mortgage advisory, 3D visualization, turnkey solutions, Mumbai real estate, luxury interiors",
  authors: [{ name: "Elite Spaces" }],
  creator: "Elite Spaces",
  publisher: "Elite Spaces",
  openGraph: {
    title: "Elite Spaces - Transform Your Vision Into Reality",
    description:
      "Premier provider of Real Estate Services, Interior Solutions, and Financial Services. Luxury living starts here.",
    url: "https://www.myelitespaces.com",
    siteName: "Elite Spaces",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elite Spaces - Luxury Living Starts Here",
    description:
      "Transform your vision into reality with our integrated real estate, interior, and financial services.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#d97706" />
        <link rel="canonical" href="https://www.myelitespaces.com" />
      </head>
      <body className={inter.className}>
        <main>{children}</main>
      </body>
    </html>
  )
}
