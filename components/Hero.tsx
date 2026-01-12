"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { CountdownTimer } from "@/components/CountdownTimer"
import { NewsletterForm } from "@/components/NewsletterForm"
import { BackgroundPaths } from "@/components/ui/background-paths"
import { ArrowRight, ChevronDown } from "lucide-react"

interface HeroProps {
  title: string[]
  subtitle: string
  eventTitle?: string
  eventDate?: string
  primaryCTA: {
    text: string
    href: string
  }
  secondaryCTA: {
    text: string
    href: string
  }
  newsletterText?: string
  showScrollIndicator?: boolean
}

export function Hero({
  title,
  subtitle,
  eventTitle,
  eventDate,
  primaryCTA,
  secondaryCTA,
  newsletterText = "Sign up for newsletter and events updates!",
  showScrollIndicator = true,
}: HeroProps) {
  return (
    <BackgroundPaths>
      <div className="flex min-h-screen items-center">
        <div className="container mx-auto max-w-container px-8 text-center">
          <div className="max-w-5xl mx-auto flex flex-col items-center w-full space-y-8">
            {/* Animated Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl sm:text-7xl md:text-8xl font-bold font-display tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/80"
            >
              {title.join(" ")}
            </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed text-center"
          >
            {subtitle}
          </motion.p>

          {/* Countdown Timer (optional) */}
          {eventTitle && eventDate && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col items-center w-full"
            >
              <h2 className="text-xl md:text-2xl font-display font-semibold text-white mb-6 text-center">
                {eventTitle}
              </h2>
              <CountdownTimer targetDate={eventDate} />
            </motion.div>
          )}

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full"
          >
            <Button size="lg" className="group" asChild>
              <a href={primaryCTA.href} target="_blank" rel="noopener noreferrer">
                {primaryCTA.text}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="group border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white" asChild>
              <a href={secondaryCTA.href} target="_blank" rel="noopener noreferrer">
                {secondaryCTA.text}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </motion.div>

          {/* Newsletter Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="max-w-md mx-auto flex flex-col items-center w-full"
          >
            <p className="text-white/70 mb-4 font-medium text-center">{newsletterText}</p>
            <NewsletterForm />
          </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        {showScrollIndicator && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 cursor-pointer"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
            {/* Mouse Icon */}
            <div className="relative w-7 h-11 border-2 border-white/40 rounded-full flex items-start justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1 h-2 bg-white/70 rounded-full"
              />
            </div>
            {/* Chevron Down */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
              <ChevronDown className="w-6 h-6 text-white/50" strokeWidth={2.5} />
            </motion.div>
          </motion.div>
        )}
      </div>
    </BackgroundPaths>
  )
}
