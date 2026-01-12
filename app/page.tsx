import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Hero } from "@/components/Hero"
import { FeaturesGrid } from "@/components/FeaturesGrid"
import { EventsSection } from "@/components/EventsSection"
import { SpeakersGallery } from "@/components/SpeakersGallery"
import { CTASection } from "@/components/ui/cta-with-rectangle"
import eventsData from "@/data/events.json"
import speakersData from "@/data/speakers-2025.json"
import homeContent from "@/data/home-content.json"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: "Home",
  description: homeContent?.hero?.subtitle || siteMetadata.description,
  image: siteMetadata.socialBanner,
  canonical: siteMetadata.siteUrl,
})

export default function HomePage() {
  const upcomingEvents = eventsData.filter((e) => e.status === "upcoming").slice(0, 2)
  const nextEvent = upcomingEvents[0]
  const featuredSpeakers = speakersData.slice(0, 6)
  const hero = homeContent.hero
  const cta = homeContent.cta

  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero
        title={["Innovate", "QA", "Events"]}
        subtitle={hero.subtitle}
        eventTitle={nextEvent ? `Get Ready for ${nextEvent.title}!` : undefined}
        eventDate={nextEvent?.date}
        primaryCTA={{
          text: hero.cta.primary.text,
          href: hero.cta.primary.href,
        }}
        secondaryCTA={{
          text: hero.cta.secondary.text,
          href: hero.cta.secondary.href,
        }}
        newsletterText="Sign up for newsletter and events updates!"
        showScrollIndicator={true}
      />
      <FeaturesGrid />
      <EventsSection events={upcomingEvents} />
      <SpeakersGallery speakers={featuredSpeakers} />
      <CTASection
        badge={{
          text: "Join Us Today",
        }}
        title={cta.title}
        description={cta.description}
        action={{
          text: cta.button.text,
          href: cta.button.href,
          variant: "default",
        }}
        withGlow={true}
      />
      <Footer />
    </div>
  )
}
