import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <div className="text-center px-4">
        <h1 className="text-9xl font-display font-bold text-primary-foreground mb-4">404</h1>
        <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">Page Not Found</h2>
        <p className="text-lg text-primary-foreground/80 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button asChild withGradientBorder>
          <Link href="/">
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  )
}
