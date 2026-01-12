"use client"

import type { Event } from "@/types"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface EventCardProps {
  event: Event
  className?: string
}

export function EventCard({ event, className }: EventCardProps) {
  const formatDateRange = () => {
    const start = format(new Date(event.date), "MMM d")
    if (event.endDate) {
      const end = format(new Date(event.endDate), "d, yyyy")
      return `${start}-${end}`
    }
    return format(new Date(event.date), "MMM d, yyyy")
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl bg-card border border-border/40 hover:border-primary/30 transition-all duration-500",
        className
      )}
    >
      {/* Image Section */}
      <div className="relative h-56 overflow-hidden bg-muted">
        <img
          src={event.image || "/placeholder.svg"}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-60" />
        
        {/* Status Badge */}
        <div className="absolute top-3 right-3">
          <div className={cn(
            "px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm border transition-all duration-300",
            event.status === "upcoming" 
              ? "bg-primary/10 border-primary/20 text-primary" 
              : "bg-muted/80 border-border/50 text-muted-foreground"
          )}>
            {event.status === "upcoming" ? "Upcoming" : "Past"}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-3">
        {/* Title */}
        <h3 className="text-xl font-semibold font-display text-foreground leading-tight group-hover:text-primary transition-colors duration-300">
          {event.title}
        </h3>

        {/* Meta Info */}
        <div className="flex flex-col gap-1.5 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
            <span className="font-medium">{formatDateRange()}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0 opacity-70" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {event.description}
        </p>

        {/* Actions */}
        <div className="flex gap-2.5 pt-3">
          {event.status === "upcoming" && event.ticketUrl && (
            <Button 
              size="sm"
              className="h-9 text-xs"
              asChild
            >
              <a href={event.ticketUrl} target="_blank" rel="noopener noreferrer">
                Get Tickets
              </a>
            </Button>
          )}
          <Button 
            variant="ghost" 
            size="sm"
            className="h-9 text-xs text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link href={`/events/${event.id}`} className="flex items-center gap-1">
              Learn More
              <ArrowRight className="w-3 h-3" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
