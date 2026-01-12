"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface CTAProps {
  badge?: {
    text: string
  }
  title: string
  description?: string
  action: {
    text: string
    href: string
    variant?: "default" | "glow"
  }
  withGlow?: boolean
  className?: string
}

export function CTASection({ badge, title, description, action, withGlow = true, className }: CTAProps) {
  return (
    <section className={cn("overflow-hidden pt-0 md:pt-0 px-4 md:px-8 py-8 md:py-12", className)}>
      <div className="relative mx-auto flex max-w-container flex-col items-center gap-6 px-8 py-12 text-center sm:gap-8 md:py-24 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 rounded-3xl">
        {/* Badge */}
        {badge && (
          <Badge variant="outline" className="opacity-0 animate-fade-in-up delay-100 border-purple-300 text-white">
            <span className="text-purple-100">{badge.text}</span>
          </Badge>
        )}

        {/* Title */}
        <h2 className="text-3xl font-semibold sm:text-5xl opacity-0 animate-fade-in-up delay-200 text-white">
          {title}
        </h2>

        {/* Description */}
        {description && <p className="text-purple-100 opacity-0 animate-fade-in-up delay-300">{description}</p>}

        {/* Action Button */}
        <Button
          variant={action.variant || "default"}
          size="lg"
          className="opacity-0 animate-fade-in-up delay-500 bg-white text-purple-700 hover:bg-purple-50"
          asChild
        >
          <a href={action.href}>{action.text}</a>
        </Button>

        {/* Glow Effect */}
        {withGlow && (
          <div className="fade-top-lg pointer-events-none absolute inset-0 rounded-3xl shadow-purple-glow opacity-0 animate-scale-in delay-700" />
        )}
      </div>
    </section>
  )
}
