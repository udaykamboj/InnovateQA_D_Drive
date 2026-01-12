import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import eventsData from "@/data/events.json"
import speakersData from "@/data/speakers-2025.json"
import galleryData from "@/data/gallery.json"
import scheduleData from "@/data/schedule-2025.json"
import { Calendar, Users, ImageIcon, Clock, ArrowUpRight } from "lucide-react"
import { genPageMetadata } from "@/lib/seo"
import siteMetadata from "@/data/siteMetadata"

export const metadata = genPageMetadata({
  title: "Admin Dashboard",
  description: "Site administration dashboard for managing events, speakers, gallery, and schedule.",
  image: siteMetadata.socialBanner,
  canonical: `${siteMetadata.siteUrl}/admin`,
})

const stats = [
  {
    title: "Total Events",
    value: eventsData.length,
    icon: Calendar,
    change: "+1 this month",
    href: "/admin/events",
  },
  {
    title: "Speakers",
    value: speakersData.length,
    icon: Users,
    change: "+3 confirmed",
    href: "/admin/speakers",
  },
  {
    title: "Gallery Photos",
    value: galleryData.length,
    icon: ImageIcon,
    change: "6 categories",
    href: "/admin/gallery",
  },
  {
    title: "Sessions",
    value: scheduleData.sessions.length,
    icon: Clock,
    change: "3 tracks",
    href: "/admin/schedule",
  },
]

export default function AdminDashboardPage() {
  const upcomingEvents = eventsData.filter((e) => e.status === "upcoming")

  return (
    <>
      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:shadow-card transition-shadow cursor-pointer group">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-3xl font-display font-bold">{stat.value}</p>
                    <p className="text-xs text-primary mt-1">{stat.change}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <stat.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Upcoming Events</CardTitle>
            <Link href="/admin/events" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all <ArrowUpRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.location}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{event.date}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Speakers */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Featured Speakers</CardTitle>
            <Link href="/admin/speakers" className="text-sm text-primary hover:underline flex items-center gap-1">
              View all <ArrowUpRight className="w-4 h-4" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockSpeakers.slice(0, 4).map((speaker) => (
                <div
                  key={speaker.id}
                  className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <img
                    src={speaker.image || "/placeholder.svg"}
                    alt={speaker.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{speaker.name}</h4>
                    <p className="text-sm text-muted-foreground">{speaker.title}</p>
                  </div>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">
                    {speaker.company}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/admin/events"
              className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Calendar className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium">Create Event</p>
            </Link>
            <Link
              href="/admin/speakers"
              className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium">Add Speaker</p>
            </Link>
            <Link
              href="/admin/gallery"
              className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <ImageIcon className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium">Upload Photos</p>
            </Link>
            <Link
              href="/admin/schedule"
              className="p-4 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-colors text-center"
            >
              <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="font-medium">Edit Schedule</p>
            </Link>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
