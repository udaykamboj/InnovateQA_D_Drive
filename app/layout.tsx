import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Open_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryProvider } from "@/components/query-provider"
import JSONLD from "@/src/components/JSONLD"
import siteMetadata from "@/data/siteMetadata"
import { genPageMetadata, genJSONLDOrganization } from "@/lib/seo"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
})

// Base site metadata for the app layout; individual pages can override by
// exporting their own `metadata` using `genPageMetadata`.
export const metadata: Metadata = {
  ...genPageMetadata({
    title: siteMetadata.title,
    description: siteMetadata.description,
    image: siteMetadata.socialBanner,
    canonical: siteMetadata.siteUrl,
  }),
  // verification keys and some icon/manifest hints
  verification: {
    google: "fz0c_cPQGrW9O_Vn0LezCc823AiF1d_ynF7O3I1xY8M",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon-57x57.png", sizes: "57x57" },
      { url: "/apple-icon-60x60.png", sizes: "60x60" },
      { url: "/apple-icon-72x72.png", sizes: "72x72" },
      { url: "/apple-icon-76x76.png", sizes: "76x76" },
      { url: "/apple-icon-114x114.png", sizes: "114x114" },
      { url: "/apple-icon-120x120.png", sizes: "120x120" },
      { url: "/apple-icon-144x144.png", sizes: "144x144" },
      { url: "/apple-icon-152x152.png", sizes: "152x152" },
      { url: "/apple-icon-180x180.png", sizes: "180x180" },
    ],
  },
  manifest: "/manifest.webmanifest",
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#4b0082" }],
  // expose some platform-specific fields so layout/head can read them
  // (Next's Metadata type is extendable via index signature at runtime)
  facebookAppId: siteMetadata.facebookAppId,
  facebookPage: siteMetadata.facebookPage,
  twitterHandle: siteMetadata.twitterHandle,
  twitterSite: siteMetadata.twitterSite,
  googleAnalyticsId: siteMetadata.googleAnalyticsId,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable}`}>
      <head>
        {/* Verification and social meta tags should come from exported `metadata` when available. */}
        {metadata.facebookAppId ? <meta property="fb:app_id" content={String(metadata.facebookAppId)} /> : null}
        {metadata.verification?.google ? (
          <meta name="google-site-verification" content={String(metadata.verification.google)} />
        ) : siteMetadata.googleSiteVerification ? (
          <meta name="google-site-verification" content={siteMetadata.googleSiteVerification} />
        ) : null}

        <meta name="twitter:card" content="summary_large_image" />
        {metadata.twitter?.site ? <meta name="twitter:site" content={String(metadata.twitter.site)} /> : metadata.twitterSite ? <meta name="twitter:site" content={String(metadata.twitterSite)} /> : null}
        {metadata.twitter?.creator ? <meta name="twitter:creator" content={String(metadata.twitter.creator)} /> : metadata.twitterHandle ? <meta name="twitter:creator" content={String(metadata.twitterHandle)} /> : null}

        {/* manifest and favicons */}
        <link rel="manifest" href="/manifest.webmanifest" />

        {/* Google Analytics (optional) */}
        {metadata.googleAnalyticsId || siteMetadata.googleAnalyticsId ? (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${metadata.googleAnalyticsId || siteMetadata.googleAnalyticsId}`} />
            <script
              // eslint-disable-next-line react/no-danger
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${metadata.googleAnalyticsId || siteMetadata.googleAnalyticsId}');`,
              }}
            />
          </>
        ) : null}
      </head>
      <body className="font-body antialiased">
        <QueryProvider>
          <TooltipProvider>
            {children}
            <Toaster />
            {/* Organization JSON-LD for SEO */}
            <JSONLD data={genJSONLDOrganization()} />
          </TooltipProvider>
        </QueryProvider>
        <Analytics />
      </body>
    </html>
  )
}
