"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { mockSchedule, mockSpeakers, mockPrograms } from "@/data/mockData"
import type { ScheduleItem } from "@/types"
import { Plus, Pencil, Trash2, MapPin, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

export default function AdminSchedulePage() {
  const [schedule, setSchedule] = useState<ScheduleItem[]>(mockSchedule)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null)
  const { toast } = useToast()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startTime: "",
    endTime: "",
    day: 1,
    track: "all",
    speakerId: "",
    room: "",
  })

  const days = [1, 2, 3]

  const getScheduleForDay = (day: number) => {
    return schedule.filter((item) => item.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime))
  }

  const getSpeaker = (speakerId: string | null) => {
    if (!speakerId) return null
    return mockSpeakers.find((s) => s.id === speakerId)
  }

  const getTrackColor = (track: string) => {
    const program = mockPrograms.find((p) => p.name === track)
    return program?.color || "#7c3aed"
  }

  const handleOpenDialog = (item?: ScheduleItem) => {
    if (item) {
      setEditingItem(item)
      setFormData({
        title: item.title,
        description: item.description,
        startTime: item.startTime,
        endTime: item.endTime,
        day: item.day,
        track: item.track,
        speakerId: item.speakerId || "",
        room: item.room,
      })
    } else {
      setEditingItem(null)
      setFormData({
        title: "",
        description: "",
        startTime: "",
        endTime: "",
        day: 1,
        track: "all",
        speakerId: "",
        room: "",
      })
    }
    setIsDialogOpen(true)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (editingItem) {
      setSchedule(
        schedule.map((item) =>
          item.id === editingItem.id ? { ...item, ...formData, speakerId: formData.speakerId || null } : item,
        ),
      )
      toast({ title: "Schedule item updated" })
    } else {
      const newItem: ScheduleItem = {
        id: Date.now().toString(),
        ...formData,
        speakerId: formData.speakerId || null,
      }
      setSchedule([...schedule, newItem])
      toast({ title: "Schedule item added" })
    }

    setIsDialogOpen(false)
  }

  const handleDelete = (id: string) => {
    setSchedule(schedule.filter((item) => item.id !== id))
    toast({ title: "Schedule item deleted", variant: "destructive" })
  }

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <p className="text-muted-foreground">Manage the event schedule</p>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="w-4 h-4 mr-2" /> Add Session
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingItem ? "Edit Session" : "Add New Session"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <Label htmlFor="title">Session Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="day">Day</Label>
                  <Select
                    value={formData.day.toString()}
                    onValueChange={(v) => setFormData({ ...formData, day: Number.parseInt(v) })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Day 1</SelectItem>
                      <SelectItem value="2">Day 2</SelectItem>
                      <SelectItem value="3">Day 3</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="track">Track</Label>
                  <Select value={formData.track} onValueChange={(v) => setFormData({ ...formData, track: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Attendees</SelectItem>
                      {mockPrograms.map((program) => (
                        <SelectItem key={program.id} value={program.name}>
                          {program.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="room">Room</Label>
                  <Input
                    id="room"
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="speaker">Speaker (Optional)</Label>
                  <Select
                    value={formData.speakerId || "none"}
                    onValueChange={(v) => setFormData({ ...formData, speakerId: v })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select speaker" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      {mockSpeakers.map((speaker) => (
                        <SelectItem key={speaker.id} value={speaker.id}>
                          {speaker.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">{editingItem ? "Update Session" : "Add Session"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="day1" className="w-full">
        <TabsList className="mb-6">
          {days.map((day) => (
            <TabsTrigger key={day} value={`day${day}`}>
              Day {day}
            </TabsTrigger>
          ))}
        </TabsList>

        {days.map((day) => (
          <TabsContent key={day} value={`day${day}`}>
            <div className="space-y-4">
              {getScheduleForDay(day).map((item) => {
                const speaker = getSpeaker(item.speakerId)
                return (
                  <Card key={item.id}>
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="md:w-32 p-4 bg-secondary/50 flex flex-col justify-center items-center border-b md:border-b-0 md:border-r border-border">
                          <span className="font-display font-bold">{item.startTime}</span>
                          <span className="text-sm text-muted-foreground">to {item.endTime}</span>
                        </div>

                        <div className="flex-1 p-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex flex-wrap gap-2">
                              {item.track !== "all" ? (
                                <Badge
                                  style={{ backgroundColor: getTrackColor(item.track) }}
                                  className="text-primary-foreground"
                                >
                                  {item.track}
                                </Badge>
                              ) : (
                                <Badge variant="secondary">All Attendees</Badge>
                              )}
                            </div>
                            <div className="flex gap-1">
                              <Button variant="outline" size="icon" onClick={() => handleOpenDialog(item)}>
                                <Pencil className="w-4 h-4" />
                              </Button>
                              <Button variant="outline" size="icon" onClick={() => handleDelete(item.id)}>
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </Button>
                            </div>
                          </div>

                          <h3 className="font-display font-bold mb-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{item.description}</p>

                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4 text-primary" />
                              {item.room}
                            </div>
                            {speaker && (
                              <div className="flex items-center gap-1">
                                <User className="w-4 h-4 text-primary" />
                                {speaker.name} - {speaker.company}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </>
  )
}
