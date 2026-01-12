import type { Speaker } from "@/types"
import { Linkedin, Twitter } from "lucide-react"
import { Card, CardContent } from "@/src/components/ui/card"

interface SpeakerCardProps {
  speaker: Speaker
}

export function SpeakerCard({ speaker }: SpeakerCardProps) {
  return (
    <Card className="group overflow-hidden border-0 shadow-card hover:shadow-glow transition-all duration-500 gradient-card">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={speaker.image || "/placeholder.svg"}
          alt={speaker.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex gap-3">
              {speaker.linkedIn && (
                <a
                  href={speaker.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-primary-foreground" />
                </a>
              )}
              {speaker.twitter && (
                <a
                  href={speaker.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <Twitter className="w-5 h-5 text-primary-foreground" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      <CardContent className="p-6">
        <h3 className="font-display font-bold text-lg mb-1">{speaker.name}</h3>
        <p className="text-sm text-primary font-medium mb-1">{speaker.title}</p>
        <p className="text-sm text-muted-foreground mb-4">{speaker.company}</p>
        {speaker.sessionTitle && (
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Session</p>
            <p className="font-medium text-sm">{speaker.sessionTitle}</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
