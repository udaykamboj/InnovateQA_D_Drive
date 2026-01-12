"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search } from "lucide-react"
import { format } from "date-fns"

interface ContactMessage {
  id: number
  name: string
  email: string
  subject: string
  message: string
  status: "new" | "replied" | "archived"
  createdAt: string
}

export default function AdminContactPage() {
  const [messages] = useState<ContactMessage[]>([
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      subject: "Question about upcoming event",
      message: "Hi, I'd like to know more about the upcoming QA conference...",
      status: "new",
      createdAt: "2024-03-15T10:30:00Z",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      subject: "Partnership inquiry",
      message: "We're interested in partnering for the next event...",
      status: "replied",
      createdAt: "2024-03-14T15:20:00Z",
    },
  ])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-muted-foreground">Manage contact form submissions</p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search messages..." className="pl-9" />
        </div>
        <Select defaultValue="all">
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Messages</SelectItem>
            <SelectItem value="new">New</SelectItem>
            <SelectItem value="replied">Replied</SelectItem>
            <SelectItem value="archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        {messages.map((message) => (
          <Card key={message.id}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg">{message.subject}</h3>
                  <p className="text-sm text-muted-foreground">
                    From: {message.name} ({message.email})
                  </p>
                </div>
                <Badge
                  variant={
                    message.status === "new" ? "default" : message.status === "replied" ? "secondary" : "outline"
                  }
                >
                  {message.status}
                </Badge>
              </div>
              <p className="text-muted-foreground mb-4">{message.message}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  {format(new Date(message.createdAt), "MMM d, yyyy 'at' h:mm a")}
                </span>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    Reply
                  </Button>
                  <Button size="sm" variant="ghost">
                    Archive
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
