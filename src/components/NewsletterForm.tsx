"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import { CheckCircle } from "lucide-react"

export function NewsletterForm() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSubscribed, setIsSubscribed] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubscribed(true)
    toast({
      title: "Successfully subscribed!",
      description: "You'll receive updates about our events.",
    })
    setIsLoading(false)
  }

  if (isSubscribed) {
    return (
      <div className="flex items-center gap-3 text-primary-foreground">
        <CheckCircle className="w-6 h-6" />
        <span className="font-medium">Thank you for subscribing!</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-white/5 border-white/20 text-white placeholder:text-white/50 focus:border-white/50 rounded-full px-4"
      />
      <Button type="submit" variant="outline" disabled={isLoading} className="whitespace-nowrap bg-transparent">
        {isLoading ? "Subscribing..." : "Subscribe"}
      </Button>
    </form>
  )
}
