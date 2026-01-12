"use client"
import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon"
import { useScroll } from "@/components/ui/use-scroll"
import { X } from "lucide-react"
import { usePathname } from "next/navigation"
import siteConfig from "@/data/site-config.json"

export function Navbar() {
  const [open, setOpen] = React.useState(false)
  const scrolled = useScroll(50)
  const pathname = usePathname()
  
  // Pages with dark hero backgrounds
  const isDarkHeroPage = pathname === '/'
  const shouldBeTransparent = isDarkHeroPage && !scrolled

  const links = siteConfig.navigation

  React.useEffect(() => {
    if (open) {
      // Disable scroll
      document.body.style.overflow = "hidden"
    } else {
      // Re-enable scroll
      document.body.style.overflow = ""
    }

    // Cleanup when component unmounts (important for Next.js)
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header className="fixed z-50 w-full pt-2 px-8">
      <nav
        className={cn(
          "mx-auto max-w-container rounded-3xl px-6 transition-all duration-300 lg:px-12",
          scrolled && "bg-background/50 backdrop-blur-2xl border border-border/30"
        )}
      >
        <div
          className={cn(
            "relative flex items-center justify-between py-4 duration-200 lg:py-6",
            scrolled && "lg:py-4"
          )}
        >
          <Link href="/" className="flex items-center gap-2 z-10">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
              <span className="text-primary-foreground font-bold text-lg">{siteConfig.site.logo.text}</span>
            </div>
            <span
              className={cn(
                "font-bold text-lg transition-all duration-300",
                shouldBeTransparent ? "text-white" : "text-foreground"
              )}
            >
              {siteConfig.site.name}
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-2">
            {links.map((link, i) => (
              <Button
                key={i}
                variant="navLink"
                className={cn(
                  shouldBeTransparent
                    ? "text-white/90 hover:bg-white/10 hover:text-white"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground"
                )}
                asChild
              >
                <Link href={link.href}>{link.label}</Link>
              </Button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant={shouldBeTransparent ? "ghost" : "outline"}
              className={cn(
                "transition-colors",
                shouldBeTransparent
                  ? "border-white/30 text-white hover:bg-white/10 hover:text-white"
                  : "border-border text-foreground hover:bg-accent hover:text-accent-foreground"
              )}
              asChild
            >
              <Link href={siteConfig.cta.primary.href}>{siteConfig.cta.primary.text}</Link>
            </Button>
            <Button
              className={cn(
                "transition-colors",
                shouldBeTransparent
                  ? "bg-white text-black hover:bg-white/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              )}
              asChild
            >
              <Link href={siteConfig.cta.secondary.href}>{siteConfig.cta.secondary.text}</Link>
            </Button>
          </div>

          <button
            className={cn(
              "lg:hidden p-2 transition-colors rounded-md",
              shouldBeTransparent
                ? "text-white hover:bg-white/10"
                : "text-foreground hover:bg-accent"
            )}
            onClick={(e) => {
              e.stopPropagation()
              setOpen(!open)
            }}
            aria-label="Toggle mobile menu"
          >
            <MenuToggleIcon open={open} className="size-6" duration={300} />
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-[999] bg-background/95 backdrop-blur-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-end px-6 pt-6 pb-4">
            <button
              onClick={() => setOpen(false)}
              className="p-2 text-foreground hover:bg-accent rounded-md transition-colors"
              aria-label="Close mobile menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="px-6 pb-8">
            <div className="space-y-1 mb-8">
              {links.map((link) => (
                <Button
                  key={link.label}
                  variant="ghost"
                  className="w-full justify-start"
                  asChild
                >
                  <Link href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </Link>
                </Button>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t border-border">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/contact" onClick={() => setOpen(false)}>
                  Contact
                </Link>
              </Button>
              <Button className="w-full" asChild>
                <Link href="/admin" onClick={() => setOpen(false)}>
                  Admin
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
