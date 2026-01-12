import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Linkedin, Briefcase, MapPin } from "lucide-react"
import speakersData from "@/data/speakers-2025.json"
import { PageHeader } from "@/components/PageHeader"

export async function generateStaticParams() {
  return speakersData.map((speaker) => ({
    id: speaker.id,
  }))
}

export default function SpeakerDetailPage({ params }: { params: { id: string } }) {
  const speaker = speakersData.find((s) => s.id === params.id)

  if (!speaker) {
    notFound()
  }

  const badgeText = speaker.keynote ? "Keynote Speaker" : speaker.workshop ? "Workshop Leader" : "Speaker"

  return (
    <div className="min-h-screen bg-background">
      <PageHeader
        badge={badgeText}
        title={speaker.name}
        description={`${speaker.title} at ${speaker.company}`}
        ctaText={speaker.linkedin ? "Connect on LinkedIn" : undefined}
        ctaHref={speaker.linkedin}
        ctaSecondaryText="All Speakers"
        ctaSecondaryHref="/speakers"
      />

      {/* Content Section */}
      <div className="container mx-auto max-w-container px-8 pb-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Topic */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {speaker.keynote ? "Keynote Topic" : speaker.workshop ? "Workshop" : "Topic"}
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">{speaker.topic}</p>
          </section>

          {/* Bio */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-4">Biography</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{speaker.bio}</p>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-muted rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">Don't Miss {speaker.name}'s Session!</h3>
            <p className="text-muted-foreground mb-6">Join us at Innovate QA 2025 on June 5, 2025 in Seattle</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/schedule"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
              >
                View Full Schedule
              </Link>
              <a
                href="https://www.eventbrite.com/e/innovateqa-seattle-2025-tickets-1143506060409"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:bg-accent/90 transition-colors"
              >
                Register Now
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
