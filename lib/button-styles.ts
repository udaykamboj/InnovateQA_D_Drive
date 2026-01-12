import type { ButtonProps } from "@/components/ui/button"

// Define all your button styles in one place
export const buttonStyles = {
  // Hero Section Buttons
  heroPrimary: {
    variant: "gradient" as const,
    size: "lg" as const,
    withArrow: true,
    arrowDirection: "right" as const,
  },
  heroSecondary: {
    variant: "outlineWhite" as const,
    size: "lg" as const,
    withArrow: true,
    arrowDirection: "right" as const,
  },

  // Navigation Buttons
  navLink: {
    variant: "navLink" as const,
  },
  navPrimary: {
    variant: "default" as const,
  },
  navSecondary: {
    variant: "outline" as const,
  },

  // Section Buttons
  sectionCTA: {
    variant: "outline" as const,
    withArrow: true,
    arrowDirection: "right" as const,
  },
  sectionPrimary: {
    variant: "default" as const,
    withArrow: true,
  },

  // Mobile Menu Buttons
  mobileMenuItem: {
    variant: "ghost" as const,
    className: "w-full justify-start px-4 py-3 text-base font-medium",
  },
  mobilePrimary: {
    variant: "default" as const,
    className: "w-full",
  },
  mobileSecondary: {
    variant: "outline" as const,
    className: "w-full",
  },

  // Admin/Action Buttons
  adminPrimary: {
    variant: "default" as const,
    size: "default" as const,
  },
  adminSecondary: {
    variant: "outline" as const,
    size: "default" as const,
  },
  adminDanger: {
    variant: "destructive" as const,
    size: "default" as const,
  },

  // Link Buttons
  linkWithArrow: {
    variant: "ghost" as const,
    withArrow: true,
    arrowDirection: "right" as const,
  },
  linkPlain: {
    variant: "link" as const,
  },

  // Special Purpose
  iconOnly: {
    variant: "ghost" as const,
    size: "icon" as const,
  },
  clearWithArrow: {
    variant: "clear" as const,
    withArrow: true,
  },
} satisfies Record<string, Partial<ButtonProps>>

export type ButtonStyleName = keyof typeof buttonStyles
