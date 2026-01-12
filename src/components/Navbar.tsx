"use client"
import React from "react"
import Link from "next/link"
import { Button } from "@/src/components/ui/button"
import { cn } from "@/lib/utils"
import { MenuToggleIcon } from "@/src/components/ui/menu-toggle-icon"
import { createPortal } from "react-dom"
import type { LucideIcon } from "lucide-react"
import {
  CodeIcon,
  GlobeIcon,
  LayersIcon,
  UserPlusIcon,
  Users,
  Star,
  FileText,
  Shield,
  RotateCcw,
  Handshake,
  Leaf,
  HelpCircle,
  BarChart,
  PlugIcon,
} from "lucide-react"
import { useScroll } from "@/hooks/use-scroll"

type LinkItem = {
  title: string
  href: string
  icon: LucideIcon
  description?: string
}

export function Navbar() {
  const [open, setOpen] = React.useState(false)
  const scrolled = useScroll(10)

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300",
        scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">I</span>
            </div>
            <span
              className={cn(
                "font-bold text-lg transition-colors duration-300",
                scrolled ? "text-foreground" : "text-primary-foreground",
              )}
            >
              Innovate QA
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                scrolled
                  ? "text-primary hover:bg-accent"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Home
            </Link>
            <Link
              href="/events"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                scrolled
                  ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Events
            </Link>
            <Link
              href="/speakers"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                scrolled
                  ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Speakers
            </Link>
            <Link
              href="/schedule"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                scrolled
                  ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Schedule
            </Link>
            <Link
              href="/gallery"
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                scrolled
                  ? "text-foreground hover:bg-accent hover:text-accent-foreground"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              Gallery
            </Link>
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="outline" asChild>
            <Link href="/admin">Admin</Link>
          </Button>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label="Toggle menu"
        >
          <MenuToggleIcon
            open={open}
            className={cn(
              "h-6 w-6 transition-colors duration-300",
              scrolled ? "text-foreground" : "text-primary-foreground",
            )}
          />
        </button>
      </div>

      <MobileMenu open={open}>
        <nav className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 overflow-y-auto">
            <Link href="/" className="text-foreground font-medium">
              Home
            </Link>
            <Link href="/events" className="text-foreground font-medium">
              Events
            </Link>
            <Link href="/speakers" className="text-foreground font-medium">
              Speakers
            </Link>
            <Link href="/schedule" className="text-foreground font-medium">
              Schedule
            </Link>
            <Link href="/gallery" className="text-foreground font-medium">
              Gallery
            </Link>
          </div>
        </nav>
        <div className="mt-auto flex flex-col gap-3 pt-6 border-t border-border">
          <Button className="w-full" asChild>
            <Link href="/admin">Admin</Link>
          </Button>
        </div>
      </MobileMenu>
    </header>
  )
}

type MobileMenuProps = React.ComponentProps<"div"> & {
  open: boolean
}

function MobileMenu({ open, children, className, ...props }: MobileMenuProps) {
  if (!open || typeof window === "undefined") return null

  return createPortal(
    <div className={cn("fixed inset-x-0 top-16 bottom-0 z-40 bg-background md:hidden", className)} {...props}>
      <div className="flex flex-col h-full p-6 overflow-y-auto">{children}</div>
    </div>,
    document.body,
  )
}

function ListItem({ title, description, icon: Icon, className, href, ...props }: React.ComponentProps<"a"> & LinkItem) {
  return (
    <a
      href={href}
      className={cn("flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-accent", className)}
      {...props}
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-background">
        <Icon className="h-5 w-5 text-foreground" />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-foreground">{title}</span>
        {description && <span className="text-xs text-muted-foreground">{description}</span>}
      </div>
    </a>
  )
}

const productLinks: LinkItem[] = [
  {
    title: "Website Builder",
    href: "#",
    description: "Create responsive websites with ease",
    icon: GlobeIcon,
  },
  {
    title: "Cloud Platform",
    href: "#",
    description: "Deploy and scale apps in the cloud",
    icon: LayersIcon,
  },
  {
    title: "Team Collaboration",
    href: "#",
    description: "Tools to help your teams work better together",
    icon: UserPlusIcon,
  },
  {
    title: "Analytics",
    href: "#",
    description: "Track and analyze your website traffic",
    icon: BarChart,
  },
  {
    title: "Integrations",
    href: "#",
    description: "Connect your apps and services",
    icon: PlugIcon,
  },
  {
    title: "API",
    href: "#",
    description: "Build custom integrations with our API",
    icon: CodeIcon,
  },
]

const companyLinks: LinkItem[] = [
  {
    title: "About Us",
    href: "#",
    description: "Learn more about our story and team",
    icon: Users,
  },
  {
    title: "Customer Stories",
    href: "#",
    description: "See how we have helped our clients succeed",
    icon: Star,
  },
  {
    title: "Partnerships",
    href: "#",
    icon: Handshake,
    description: "Collaborate with us for mutual growth",
  },
]

const companyLinks2: LinkItem[] = [
  {
    title: "Terms of Service",
    href: "#",
    icon: FileText,
  },
  {
    title: "Privacy Policy",
    href: "#",
    icon: Shield,
  },
  {
    title: "Refund Policy",
    href: "#",
    icon: RotateCcw,
  },
  {
    title: "Blog",
    href: "#",
    icon: Leaf,
  },
  {
    title: "Help Center",
    href: "#",
    icon: HelpCircle,
  },
]
