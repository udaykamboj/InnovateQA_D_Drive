import Link from "next/link"
import { Instagram, Linkedin, Twitter, Youtube } from "lucide-react"

const socialLinks = [
  { icon: Instagram, href: "https://instagram.com/innovateqaevents", label: "Instagram" },
  { icon: Linkedin, href: "https://linkedin.com/company/innovateqa-events", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com/innovateqaevent", label: "X (Twitter)" },
  { icon: Youtube, href: "https://youtube.com/@InnovateQAEvents", label: "YouTube" },
]

const footerLinks = [
  { label: "Privacy Policy", path: "/privacy" },
  { label: "Diversity & Inclusion", path: "/diversity" },
  { label: "Contact Us", path: "/contact" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-button flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-xl">I</span>
              </div>
              <span className="font-display font-bold text-xl">Innovate QA</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              The premier conference for Quality Professionals and Engineering Leaders who want more than theory.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className="text-background/70 hover:text-background transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-display font-semibold mb-4">Connect With Us</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} Innovate QA Events - All Rights Reserved.
          </p>
          <p className="text-background/50 text-sm flex items-center gap-1">
            Created with <span className="text-purple-vibrant">💜</span> Innovate QA Team
          </p>
        </div>
      </div>
    </footer>
  )
}
