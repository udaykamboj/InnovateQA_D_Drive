"use client"

import { Card } from "@/components/ui/card"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, Search, Trash2 } from "lucide-react"
import { format } from "date-fns"

interface Subscriber {
  id: number
  email: string
  subscribedAt: string
  status: "active" | "unsubscribed"
}

export default function AdminSubscribersPage() {
  const [subscribers] = useState<Subscriber[]>([
    { id: 1, email: "john.doe@example.com", subscribedAt: "2024-01-15", status: "active" },
    { id: 2, email: "jane.smith@example.com", subscribedAt: "2024-01-20", status: "active" },
    { id: 3, email: "bob.wilson@example.com", subscribedAt: "2024-02-01", status: "unsubscribed" },
  ])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-muted-foreground">Manage newsletter subscribers</p>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search subscribers..." className="pl-9" />
        </div>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Subscribed Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscribers.map((subscriber) => (
              <TableRow key={subscriber.id}>
                <TableCell className="font-medium">{subscriber.email}</TableCell>
                <TableCell>{format(new Date(subscriber.subscribedAt), "MMM d, yyyy")}</TableCell>
                <TableCell>
                  <Badge variant={subscriber.status === "active" ? "default" : "secondary"}>{subscriber.status}</Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="ghost">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
