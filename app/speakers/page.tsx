import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin } from "lucide-react"
import Link from "next/link"
import speakers2025 from "@/data/speakers-2025.json"
import { PageHeader } from "@/components/PageHeader"
import pageHeaders from "@/data/page-headers.json"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: pageHeaders.speakers?.title || "Speakers",
  description: pageHeaders.speakers?.description || siteMetadata.description,
  image: siteMetadata.socialBanner,
  canonical: `${siteMetadata.siteUrl}/speakers`,
})

export default function SpeakersPage() {
  const keynoteSpeakers = speakers2025.filter((s) => s.keynote || s.workshop)
  const regularSpeakers = speakers2025.filter((s) => !s.keynote && !s.workshop)
  const headerData = pageHeaders.speakers

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHeader
        badge={headerData.badge}
        title={headerData.title}
        description={headerData.description}
        ctaText={headerData.cta.primary.text}
        ctaHref={headerData.cta.primary.href}
        ctaSecondaryText={headerData.cta.secondary.text}
        ctaSecondaryHref={headerData.cta.secondary.href}
      />

      {/* Keynote Speakers */}
      {keynoteSpeakers.length > 0 && (
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto max-w-container px-8">
            <div className="text-center mb-12">
              <Badge className="mb-4" variant="secondary">
                Featured
              </Badge>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Keynote Speakers & Workshops</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {keynoteSpeakers.map((speaker) => (
                <Link key={speaker.id} href={`/speakers/${speaker.id}`}>
                  <Card className="overflow-hidden hover:shadow-card transition-all duration-300 group h-full">
                    <CardContent className="p-0">
                      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                        <img
                          src={speaker.image || "/placeholder.svg"}
                          alt={speaker.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {speaker.keynote && (
                          <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Keynote</Badge>
                        )}
                        {speaker.workshop && (
                          <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">Workshop</Badge>
                        )}
                      </div>
                      <div className="p-6">
                        <h3 className="text-2xl font-display font-bold mb-2">{speaker.name}</h3>
                        <p className="text-primary font-medium mb-1">{speaker.title}</p>
                        <p className="text-muted-foreground text-sm mb-4">{speaker.company}</p>

                        <div className="mb-4 p-4 bg-secondary/50 rounded-lg">
                          <p className="text-sm font-semibold text-foreground mb-1">
                            {speaker.keynote ? "Keynote Topic:" : "Workshop:"}
                          </p>
                          <p className="text-sm text-foreground">{speaker.topic}</p>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">{speaker.bio}</p>

                        {speaker.linkedin && (
                          <span className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                            <Linkedin className="w-4 h-4" />
                            Connect on LinkedIn
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Speakers */}
      <section className="py-20">
        <div className="container mx-auto max-w-container px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Conference Speakers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Expert practitioners sharing real-world insights from Amazon, Microsoft, and leading tech companies
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularSpeakers.map((speaker) => (
              <Link key={speaker.id} href={`/speakers/${speaker.id}`}>
                <Card className="overflow-hidden hover:shadow-card transition-all duration-300 group h-full">
                  <CardContent className="p-0">
                    <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                      <img
                        src={speaker.image || "/placeholder.svg"}
                        alt={speaker.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-display font-bold mb-2">{speaker.name}</h3>
                      <p className="text-primary font-medium text-sm mb-1">{speaker.title}</p>
                      <p className="text-muted-foreground text-sm mb-4">{speaker.company}</p>

                      <div className="mb-4 p-3 bg-secondary/50 rounded-lg">
                        <p className="text-xs font-semibold text-foreground mb-1">Topic:</p>
                        <p className="text-sm text-foreground leading-snug">{speaker.topic}</p>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">{speaker.bio}</p>

                      {speaker.linkedin && (
                        <span className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-medium">
                          <Linkedin className="w-4 h-4" />
                          LinkedIn
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
