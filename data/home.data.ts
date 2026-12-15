import type { HeroContent } from "@/types/home.types";

export const HERO_CONTENT: HeroContent = {
  fullName: "EKvinder Kaur",
  nameWords: ["EKvinder", "Kaur"],
  splitFlap: {
    staggerMs: 75,
    tickMs: 75,
    minRolls: 10,
    rollsPerIndex: 2,
    initialDelayMs: 60,
  },
  bikeImageSrc: "/images/hero-bike.png",
  bikeImageAlt: "Rider on a black cruiser motorcycle with headlight beam",
  overview: {
    availabilityText: "Available for New Project",
    navItems: [
      { label: "Work", count: "[40]", href: "#work" },
      { label: "Service", count: "[4]", href: "#service" },
      { label: "Experience", count: "[9y+]", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    primaryCtaLabel: "Let's Talk",
    primaryCtaHref: "#contact",
    firstNameDisplay: "EKVINDER",
    lastNameDisplay: "KAUR",
    roleTitle: "Full Stack Developer",
    bio: "Building modern web applications and digital experiences with clean code, thoughtful design, and scalable technologies.",
    secondaryCtaLabel: "Let's collaborate",
    secondaryCtaHref: "#contact",
    socialLinks: [
      { label: "GitHub", href: "https://github.com", icon: "github" },
      { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
      { label: "Email", href: "mailto:hello@ekvinderkaur.dev", icon: "email" },
      { label: "Resume", href: "#resume", icon: "resume" },
    ],
  },
};
