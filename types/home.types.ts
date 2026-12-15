export interface SplitFlapConfig {
  /** Milliseconds between individual character tile starts */
  staggerMs: number;
  /** Milliseconds between each glyph roll tick */
  tickMs: number;
  /** Base number of random roll steps before locking a character */
  minRolls: number;
  /** Additional roll steps added progressively per character index */
  rollsPerIndex: number;
  /** Initial delay before the reveal sequence begins */
  initialDelayMs: number;
}

export interface HeroNavItem {
  label: string;
  count?: string;
  href: string;
}

export interface HeroSocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "email" | "resume";
}

export interface HeroOverviewContent {
  availabilityText: string;
  navItems: readonly HeroNavItem[];
  primaryCtaLabel: string;
  primaryCtaHref: string;
  firstNameDisplay: string;
  lastNameDisplay: string;
  roleTitle: string;
  bio: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  socialLinks: readonly HeroSocialLink[];
}

export interface HeroContent {
  fullName: string;
  nameWords: readonly string[];
  splitFlap: SplitFlapConfig;
  bikeImageSrc: string;
  bikeImageAlt: string;
  overview: HeroOverviewContent;
}
