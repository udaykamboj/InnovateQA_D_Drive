export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  location: string;
  image: string;
  status: "upcoming" | "past" | "draft";
  ticketUrl?: string;
  applyToSpeakUrl?: string;
}

export interface Speaker {
  id: string;
  name: string;
  title: string;
  company: string;
  bio: string;
  image: string;
  linkedIn?: string;
  twitter?: string;
  sessionTitle?: string;
  sessionDescription?: string;
}

export interface Program {
  id: string;
  name: string;
  description: string;
  color: string;
}

export interface ScheduleItem {
  id: string;
  eventId: string;
  title: string;
  description: string;
  startTime: string;
  endTime: string;
  day: number;
  track: string;
  speakerId: string | null;
  room: string;
}

export interface GalleryImage {
  id: string;
  eventId: string;
  url: string;
  caption: string;
  category: "sessions" | "networking" | "workshops" | "venue" | "other";
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: Date;
}
