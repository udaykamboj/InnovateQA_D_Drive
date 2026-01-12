import { Event, Speaker, ScheduleItem, GalleryImage, Program } from "../types";

export const mockEvents: Event[] = [
  {
    id: "1",
    title: "Innovate QA 2026",
    description: "The premier conference for Quality Professionals and Engineering Leaders who want more than theory. Unlike traditional testing conferences, we strip away the fluff and deliver practical, engineering-focused content.",
    date: "2026-01-01",
    endDate: "2026-01-03",
    location: "San Francisco, CA",
    image: "/placeholder.svg",
    status: "upcoming",
    ticketUrl: "https://eventbrite.com",
    applyToSpeakUrl: "https://forms.google.com"
  },
  {
    id: "2",
    title: "Innovate QA 2025",
    description: "Get ready for the next chapter of quality engineering excellence. Join us for three days of immersive learning, networking, and innovation.",
    date: "2025-06-04",
    endDate: "2025-06-06",
    location: "Seattle, WA",
    image: "/placeholder.svg",
    status: "upcoming",
    ticketUrl: "https://eventbrite.com",
    applyToSpeakUrl: "https://forms.google.com"
  },
  {
    id: "3",
    title: "Innovate QA 2024",
    description: "A landmark event that brought together 500+ quality professionals from around the world. Thank you for making it unforgettable!",
    date: "2024-06-05",
    endDate: "2024-06-07",
    location: "Austin, TX",
    image: "/placeholder.svg",
    status: "past"
  }
];

export const mockSpeakers: Speaker[] = [
  {
    id: "1",
    name: "Sarah Chen",
    title: "Director of Quality Engineering",
    company: "Amazon",
    bio: "Sarah leads a team of 50+ quality engineers at Amazon, focusing on AI-driven testing strategies and building high-confidence release pipelines.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    twitter: "https://twitter.com",
    sessionTitle: "AI-Powered Testing at Scale",
    sessionDescription: "Learn how Amazon leverages machine learning to predict test failures and optimize test execution."
  },
  {
    id: "2",
    name: "Marcus Johnson",
    title: "Principal Software Engineer",
    company: "Microsoft",
    bio: "Marcus has spent 15 years building testing frameworks and tools that power some of the world's most critical software systems.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    sessionTitle: "The Future of Test Automation",
    sessionDescription: "Exploring cutting-edge approaches to test automation that go beyond traditional record-and-playback."
  },
  {
    id: "3",
    name: "Elena Rodriguez",
    title: "VP of Engineering",
    company: "Google",
    bio: "Elena is passionate about building quality-first engineering cultures and has led transformational QA initiatives across multiple organizations.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    twitter: "https://twitter.com",
    sessionTitle: "Building Quality-First Engineering Cultures",
    sessionDescription: "A deep dive into organizational strategies for embedding quality into every stage of the development lifecycle."
  },
  {
    id: "4",
    name: "David Kim",
    title: "Staff Engineer",
    company: "Netflix",
    bio: "David specializes in chaos engineering and resilience testing, helping teams build systems that gracefully handle failures.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    sessionTitle: "Chaos Engineering for QA",
    sessionDescription: "How Netflix uses chaos engineering principles to ensure system reliability at scale."
  },
  {
    id: "5",
    name: "Priya Patel",
    title: "Head of QA",
    company: "Stripe",
    bio: "Priya leads quality initiatives for Stripe's payment infrastructure, ensuring reliability for millions of daily transactions.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    sessionTitle: "Testing Financial Systems",
    sessionDescription: "Best practices for testing high-stakes financial applications where failures can cost millions."
  },
  {
    id: "6",
    name: "Alex Thompson",
    title: "Engineering Manager",
    company: "Spotify",
    bio: "Alex focuses on mobile testing strategies and has pioneered innovative approaches to testing audio streaming applications.",
    image: "/placeholder.svg",
    linkedIn: "https://linkedin.com",
    twitter: "https://twitter.com",
    sessionTitle: "Mobile Testing Excellence",
    sessionDescription: "Strategies for comprehensive mobile app testing across diverse devices and network conditions."
  }
];

export const mockPrograms: Program[] = [
  {
    id: "1",
    name: "Leadership Track",
    description: "For engineering managers and QA leaders looking to drive organizational change and build high-performing teams.",
    color: "#7c3aed"
  },
  {
    id: "2",
    name: "IC Track",
    description: "Hands-on technical sessions for individual contributors who want to level up their testing skills.",
    color: "#8b5cf6"
  },
  {
    id: "3",
    name: "Workshop Track",
    description: "Interactive workshops where you'll build real solutions with expert guidance.",
    color: "#a78bfa"
  }
];

export const mockSchedule: ScheduleItem[] = [
  // Day 1
  {
    id: "1",
    eventId: "1",
    title: "Registration & Welcome Coffee",
    description: "Pick up your badge and enjoy networking with fellow attendees",
    startTime: "08:00",
    endTime: "09:00",
    day: 1,
    track: "all",
    speakerId: null,
    room: "Main Lobby"
  },
  {
    id: "2",
    eventId: "1",
    title: "Opening Keynote: The Future of Quality",
    description: "Setting the stage for three days of innovation and learning",
    startTime: "09:00",
    endTime: "10:00",
    day: 1,
    track: "all",
    speakerId: "3",
    room: "Main Stage"
  },
  {
    id: "3",
    eventId: "1",
    title: "AI-Powered Testing at Scale",
    description: "Learn how Amazon leverages machine learning to predict test failures",
    startTime: "10:30",
    endTime: "11:30",
    day: 1,
    track: "Leadership Track",
    speakerId: "1",
    room: "Room A"
  },
  {
    id: "4",
    eventId: "1",
    title: "The Future of Test Automation",
    description: "Cutting-edge approaches to test automation",
    startTime: "10:30",
    endTime: "11:30",
    day: 1,
    track: "IC Track",
    speakerId: "2",
    room: "Room B"
  },
  {
    id: "5",
    eventId: "1",
    title: "Hands-on: Building Your First Test Framework",
    description: "Workshop session for building robust test frameworks",
    startTime: "10:30",
    endTime: "12:30",
    day: 1,
    track: "Workshop Track",
    speakerId: null,
    room: "Workshop Room"
  },
  {
    id: "6",
    eventId: "1",
    title: "Lunch & Networking",
    description: "Enjoy lunch while connecting with speakers and attendees",
    startTime: "12:30",
    endTime: "14:00",
    day: 1,
    track: "all",
    speakerId: null,
    room: "Dining Hall"
  },
  // Day 2
  {
    id: "7",
    eventId: "1",
    title: "Building Quality-First Engineering Cultures",
    description: "Organizational strategies for embedding quality",
    startTime: "09:00",
    endTime: "10:00",
    day: 2,
    track: "Leadership Track",
    speakerId: "3",
    room: "Room A"
  },
  {
    id: "8",
    eventId: "1",
    title: "Chaos Engineering for QA",
    description: "Using chaos engineering principles for reliability",
    startTime: "09:00",
    endTime: "10:00",
    day: 2,
    track: "IC Track",
    speakerId: "4",
    room: "Room B"
  },
  {
    id: "9",
    eventId: "1",
    title: "Testing Financial Systems",
    description: "Best practices for high-stakes financial testing",
    startTime: "10:30",
    endTime: "11:30",
    day: 2,
    track: "Leadership Track",
    speakerId: "5",
    room: "Room A"
  },
  {
    id: "10",
    eventId: "1",
    title: "Mobile Testing Excellence",
    description: "Comprehensive mobile testing strategies",
    startTime: "10:30",
    endTime: "11:30",
    day: 2,
    track: "IC Track",
    speakerId: "6",
    room: "Room B"
  }
];

export const mockGallery: GalleryImage[] = [
  {
    id: "1",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Keynote Session - Innovate QA 2024",
    category: "sessions"
  },
  {
    id: "2",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Networking Lunch",
    category: "networking"
  },
  {
    id: "3",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Workshop in Progress",
    category: "workshops"
  },
  {
    id: "4",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Panel Discussion",
    category: "sessions"
  },
  {
    id: "5",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Evening Reception",
    category: "networking"
  },
  {
    id: "6",
    eventId: "3",
    url: "/placeholder.svg",
    caption: "Conference Hall",
    category: "venue"
  }
];
