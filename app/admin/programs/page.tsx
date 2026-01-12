"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Pencil, Plus, Trash2 } from "lucide-react"

interface Program {
  id: number
  title: string
  description: string
  features: string[]
}

export default function AdminProgramsPage() {
  const [programs] = useState<Program[]>([
    {
      id: 1,
      title: "Professional Development",
      description: "Ongoing learning and certification programs",
      features: ["Workshops", "Certifications", "Mentorship"],
    },
    {
      id: 2,
      title: "Community Engagement",
      description: "Connect with quality professionals worldwide",
      features: ["Networking Events", "Online Forums", "Local Chapters"],
    },
  ])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-muted-foreground">Manage your programs and offerings</p>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Program
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Program</DialogTitle>
              <DialogDescription>Create a new program</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Program title" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Program description" />
              </div>
              <Button className="w-full">Add Program</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {programs.map((program) => (
          <Card key={program.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {program.title}
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">{program.description}</p>
              <div className="space-y-2">
                <p className="font-semibold text-sm">Features:</p>
                <ul className="list-disc list-inside space-y-1">
                  {program.features.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
