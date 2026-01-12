"use client"

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { Calendar, MapPin, ArrowRight } from "lucide-react"
import { format } from "date-fns"
import type { Event } from "@/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface EventsSectionProps {
  events: Event[]
}

export function EventsSection({ events }: EventsSectionProps) {
  const [active, setActive] = useState(0)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handleNext = () => {
    setActive((prev) => (prev + 1) % events.length)
  }

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + events.length) % events.length)
  }

  const isActive = (index: number) => {
    return index === active
  }

  useEffect(() => {
    const interval = setInterval(handleNext, 5000)
    return () => clearInterval(interval)
  }, [])

  const getRotation = (eventId: string, seed: number) => {
    const hash = eventId.split('').reduce((acc, char) => {
      return ((acc << 5) - acc) + char.charCodeAt(0)
    }, seed)
    return (hash % 21) - 10
  }

  const formatDateRange = (event: Event) => {
    const start = format(new Date(event.date), "MMM d")
    if (event.endDate) {
      const end = format(new Date(event.endDate), "d, yyyy")
      return `${start}-${end}`
    }
    return format(new Date(event.date), "MMM d, yyyy")
  }

  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto max-w-container px-8">
        <div className="mb-8 flex items-end justify-between md:mb-14 lg:mb-16">
          <div className="flex flex-col gap-4">
            <h2 className="text-3xl font-medium md:text-4xl lg:text-5xl">Upcoming Events</h2>
            <p className="max-w-lg text-muted-foreground">Join us at our next gathering of quality leaders</p>
          </div>
          <Button variant="outline" asChild className="hidden md:flex">
            <Link href="/events" className="flex items-center gap-2">
              View All Events
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="max-w-sm md:max-w-6xl mx-auto px-4 md:px-8 lg:px-12 py-8">
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <div className="relative h-[400px] w-full">
                <AnimatePresence>
                  {events.map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{
                        opacity: 0,
                        scale: 0.9,
                        z: -100,
                        rotate: isClient ? getRotation(event.id, 1) : 0,
                      }}
                      animate={{
                        opacity: isActive(index) ? 1 : 0.7,
                        scale: isActive(index) ? 1 : 0.95,
                        z: isActive(index) ? 0 : -100,
                        rotate: isActive(index) ? 0 : (isClient ? getRotation(event.id, 2) : 0),
                        zIndex: isActive(index) ? 999 : events.length + 2 - index,
                        y: isActive(index) ? [0, -80, 0] : 0,
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.9,
                        z: 100,
                        rotate: isClient ? getRotation(event.id, 3) : 0,
                      }}
                      transition={{
                        duration: 0.4,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 origin-bottom"
                    >
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        width={500}
                        height={500}
                        draggable={false}
                        className="h-full w-full rounded-3xl object-cover object-center shadow-2xl"
                      />
                      <Badge
                        className={cn(
                          "absolute top-6 right-6",
                          event.status === "upcoming"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {event.status === "upcoming" ? "Upcoming" : "Past Event"}
                      </Badge>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
            <div className="flex justify-between flex-col py-4">
              <motion.div
                key={active}
                initial={{
                  y: 20,
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                exit={{
                  y: -20,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.2,
                  ease: "easeInOut",
                }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-3xl font-bold text-foreground font-display mb-3">{events[active].title}</h3>

                  <div className="flex flex-col gap-3 mb-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-5 h-5 text-primary" />
                      <span className="text-base">{formatDateRange(events[active])}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span className="text-base">{events[active].location}</span>
                    </div>
                  </div>
                </div>

                <motion.p className="text-base text-muted-foreground leading-relaxed">
                  {events[active].description.split(" ").map((word, index) => (
                    <motion.span
                      key={index}
                      initial={{
                        filter: "blur(10px)",
                        opacity: 0,
                        y: 5,
                      }}
                      animate={{
                        filter: "blur(0px)",
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.2,
                        ease: "easeInOut",
                        delay: 0.02 * index,
                      }}
                      className="inline-block"
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </motion.p>

                <div className="flex gap-3 pt-4">
                  {events[active].status === "upcoming" && events[active].ticketUrl && (
                    <Button asChild size="default" variant="default">
                      <a href={events[active].ticketUrl} target="_blank" rel="noopener noreferrer">
                        Get Tickets
                      </a>
                    </Button>
                  )}
                  <Button asChild variant="outline" size="default">
                    <Link href={`/events/${events[active].id}`}>Learn More</Link>
                  </Button>
                </div>
              </motion.div>

              <div className="flex gap-4 pt-12 md:pt-0">
                <button
                  onClick={handlePrev}
                  className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center group/button hover:bg-secondary/80 transition-colors"
                  aria-label="Previous event"
                >
                  <IconArrowLeft className="h-5 w-5 text-foreground group-hover/button:rotate-12 transition-transform duration-300" />
                </button>
                <button
                  onClick={handleNext}
                  className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center group/button hover:bg-secondary/80 transition-colors"
                  aria-label="Next event"
                >
                  <IconArrowRight className="h-5 w-5 text-foreground group-hover/button:-rotate-12 transition-transform duration-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
