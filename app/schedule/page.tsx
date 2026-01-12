import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { PageHeader } from "@/components/PageHeader"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, User } from "lucide-react"
import scheduleData from "@/data/schedule-2025.json"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: "Schedule",
  description: `Conference schedule and sessions. ${siteMetadata.description}`,
  image: siteMetadata.socialBanner,
  canonical: `${siteMetadata.siteUrl}/schedule`,
})

const getTrackBadgeVariant = (track: string) => {
  const trackColors: Record<string, string> = {
    keynote: "bg-primary text-primary-foreground",
    automation: "bg-blue-500 text-white",
    ai: "bg-purple-500 text-white",
    strategy: "bg-green-500 text-white",
    cloud: "bg-cyan-500 text-white",
    workshop: "bg-amber-500 text-white",
    mobile: "bg-pink-500 text-white",
    performance: "bg-red-500 text-white",
    culture: "bg-indigo-500 text-white",
  }
  return trackColors[track] || "bg-gray-500 text-white"
}

export default function SchedulePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <PageHeader
        badge="Event Schedule"
        title="Conference Schedule"
        description={`Join us ${scheduleData.date} at ${scheduleData.location} for three days of intensive learning, networking, and hands-on workshops with industry leaders in quality engineering.`}
        showCTA={true}
        ctaText="Register Now"
        ctaHref="https://eventbrite.com"
        ctaSecondaryText="View Speakers"
        ctaSecondaryHref="/speakers"
      >
        {/* Track Legend */}
        <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t border-border/50">
          <Badge className="bg-primary text-primary-foreground">Keynote</Badge>
          <Badge className="bg-blue-500 text-white">Automation</Badge>
          <Badge className="bg-purple-500 text-white">AI & LLMs</Badge>
          <Badge className="bg-green-500 text-white">Strategy</Badge>
          <Badge className="bg-cyan-500 text-white">Cloud</Badge>
          <Badge className="bg-amber-500 text-white">Workshop</Badge>
          <Badge className="bg-pink-500 text-white">Mobile</Badge>
          <Badge className="bg-red-500 text-white">Performance</Badge>
          <Badge className="bg-indigo-500 text-white">Culture</Badge>
        </div>
      </PageHeader>

      {/* Schedule Timeline */}
      <section className="py-20">
        <div className="container mx-auto max-w-container px-8 max-w-5xl">
          <div className="space-y-6">
            {scheduleData.sessions.map((session, index) => (
              <Card
                key={index}
                className={`overflow-hidden hover:shadow-card transition-all duration-300 ${
                  session.type === "keynote" ? "border-primary border-2" : ""
                } ${session.type === "break" ? "bg-secondary/30" : ""}`}
              >
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Time Column */}
                    <div className="md:w-48 p-6 bg-secondary/50 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border">
                      <div className="flex items-center gap-2 text-primary mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-display font-bold text-lg">{session.time}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6">
                      {session.type !== "break" && session.track && (
                        <Badge className={`mb-3 ${getTrackBadgeVariant(session.track)}`}>
                          {session.track.charAt(0).toUpperCase() + session.track.slice(1)}
                        </Badge>
                      )}

                      <h3
                        className={`font-display font-bold mb-2 ${
                          session.type === "keynote" ? "text-2xl text-primary" : "text-xl"
                        }`}
                      >
                        {session.title}
                      </h3>

                      {session.description && (
                        <p className="text-muted-foreground text-sm mb-3 leading-relaxed">{session.description}</p>
                      )}

                      {session.speaker && (
                        <div className="flex items-start gap-2 text-sm mb-2">
                          <User className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <span className="font-semibold text-foreground">{session.speaker}</span>
                            {session.company && <span className="text-muted-foreground"> - {session.company}</span>}
                          </div>
                        </div>
                      )}

                      {/* Multiple sessions (parallel tracks) */}
                      {session.sessions && (
                        <div className="space-y-4 mt-4 pt-4 border-t border-border">
                          <p className="text-sm font-semibold text-muted-foreground mb-3">Parallel Sessions:</p>
                          {session.sessions.map((subSession, subIndex) => (
                            <div
                              key={subIndex}
                              className="p-4 bg-secondary/30 rounded-lg border border-border hover:border-primary/50 transition-colors"
                            >
                              {subSession.track && (
                                <Badge className={`mb-2 ${getTrackBadgeVariant(subSession.track)}`}>
                                  {subSession.track.charAt(0).toUpperCase() + subSession.track.slice(1)}
                                </Badge>
                              )}
                              <h4 className="font-semibold text-foreground mb-2">{subSession.title}</h4>
                              {subSession.speaker && (
                                <div className="flex items-start gap-2 text-sm">
                                  <User className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                  <div>
                                    <span className="font-medium text-foreground">{subSession.speaker}</span>
                                    {subSession.company && (
                                      <span className="text-muted-foreground"> - {subSession.company}</span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
