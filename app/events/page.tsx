import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { EventCard } from "@/components/EventCard"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PageHeader } from "@/components/PageHeader"
import eventsData from "@/data/events.json"
import pageHeaders from "@/data/page-headers.json"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: pageHeaders.events?.title || "Events",
  description: pageHeaders.events?.description || siteMetadata.description,
  image: siteMetadata.socialBanner,
  canonical: `${siteMetadata.siteUrl}/events`,
})

export default function EventsPage() {
  const upcomingEvents = eventsData.filter((e) => e.status === "upcoming")
  const pastEvents = eventsData.filter((e) => e.status === "past")
  const headerData = pageHeaders.events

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

      {/* Events */}
      <section className="py-16">
        <div className="container mx-auto max-w-container px-8">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming">
              <div className="grid md:grid-cols-2 gap-8">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
              {upcomingEvents.length === 0 && (
                <p className="text-center text-muted-foreground py-12">
                  No upcoming events at the moment. Check back soon!
                </p>
              )}
            </TabsContent>

            <TabsContent value="past">
              <div className="grid md:grid-cols-2 gap-8">
                {pastEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  )
}
