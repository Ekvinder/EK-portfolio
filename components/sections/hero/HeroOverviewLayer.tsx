import type { HeroOverviewContent, HeroSocialLink } from "@/types/home.types";

interface HeroOverviewLayerProps {
  overview: HeroOverviewContent;
  revealProgress: number;
}

function SocialIcon({ type }: { type: HeroSocialLink["icon"] }) {
  switch (type) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.76 2.69 1.25 3.35.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h4v12H3V9Zm7 0h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.58c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95V21h-4V9Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case "resume":
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
          <path d="M14 3v5h5M9 13h6M9 17h4" />
        </svg>
      );
  }
}

export function HeroOverviewLayer({
  overview,
  revealProgress,
}: HeroOverviewLayerProps) {
  const scale = 0.985 + revealProgress * 0.015;
  const opacity = Math.min(1, 0.85 + revealProgress * 0.15);

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between px-4 py-5 sm:px-8 sm:py-7 lg:px-12 lg:py-9"
      style={{
        backgroundColor: "var(--bg-main)",
        transform: `scale(${scale})`,
        opacity,
        transition: "opacity var(--duration-fast) linear",
      }}
    >
      {/* Subtle ambient glow matching centralized theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 55%, var(--glow-beam), transparent 72%)",
        }}
      />

      {/* Top Navigation & Availability Bar */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div
          className="inline-flex items-center gap-2.5 rounded-[var(--radius-full)] border px-3.5 py-1.5 text-[var(--font-size-xs)] font-[var(--font-weight-medium)]"
          style={{
            backgroundColor: "var(--bg-pill)",
            borderColor: "var(--border-subtle)",
            color: "var(--text-primary)",
          }}
        >
          <span
            className="h-2 w-2 rounded-[var(--radius-full)]"
            style={{ backgroundColor: "var(--status-available)" }}
          />
          <span>{overview.availabilityText}</span>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 md:flex"
        >
          {overview.navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="inline-flex items-baseline gap-1 text-[var(--font-size-xs)] font-[var(--font-weight-medium)] transition-colors duration-[var(--duration-fast)] hover:opacity-80"
              style={{ color: "var(--text-primary)" }}
            >
              <span>{item.label}</span>
              {item.count && (
                <span style={{ color: "var(--text-muted)" }}>{item.count}</span>
              )}
            </a>
          ))}
        </nav>

        <a
          href={overview.primaryCtaHref}
          className="inline-flex items-center gap-2 rounded-[var(--radius-full)] px-4 py-2 text-[var(--font-size-xs)] font-[var(--font-weight-semibold)] transition-transform duration-[var(--duration-fast)] hover:scale-[1.03]"
          style={{
            backgroundColor: "var(--bg-cta)",
            color: "var(--text-cta)",
          }}
        >
          <span>{overview.primaryCtaLabel}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      {/* Center Display Name & Arch Focal Frame */}
      <div className="relative z-10 my-auto flex flex-col items-center justify-center pt-4">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center font-sans text-[clamp(2.25rem,8vw,6.75rem)] font-[var(--font-weight-bold)] leading-[0.95] tracking-tight uppercase select-none">
          <span
            style={{
              color: "transparent",
              WebkitTextStroke: "1.5px var(--text-stroke-color)",
            }}
          >
            {overview.firstNameDisplay}
          </span>
          <span style={{ color: "var(--text-heading)" }}>
            {overview.lastNameDisplay}
          </span>
        </div>

        {/* Overlapping dark arch silhouette card (matches reference composition) */}
        <div
          className="relative -mt-3 flex h-[clamp(11rem,26vh,18rem)] w-[clamp(10rem,22vw,16rem)] items-center justify-center overflow-hidden rounded-t-[9999px] border border-b-0 sm:-mt-5"
          style={{
            background:
              "radial-gradient(circle at 50% 35%, var(--bg-elevated) 0%, var(--bg-surface) 70%, var(--bg-main) 100%)",
            borderColor: "var(--border-medium)",
            boxShadow: "var(--shadow-word-box)",
          }}
        >
          <span
            aria-hidden="true"
            className="font-mono text-[clamp(2.5rem,5vw,4.25rem)] font-[var(--font-weight-bold)] tracking-widest opacity-25"
            style={{ color: "var(--text-highlight)" }}
          >
            EK
          </span>
        </div>
      </div>

      {/* Bottom Bio + Social Pills */}
      <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div className="max-w-sm">
          <h2
            className="text-[var(--font-size-xl)] font-[var(--font-weight-bold)] sm:text-[var(--font-size-2xl)]"
            style={{ color: "var(--text-heading)" }}
          >
            {overview.roleTitle}
          </h2>
          <p
            className="mt-2 text-[var(--font-size-xs)] leading-relaxed sm:text-[var(--font-size-sm)]"
            style={{ color: "var(--text-muted)" }}
          >
            {overview.bio}
          </p>
          <a
            href={overview.secondaryCtaHref}
            className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius-full)] px-4 py-2 text-[var(--font-size-xs)] font-[var(--font-weight-semibold)] transition-transform duration-[var(--duration-fast)] hover:scale-[1.03]"
            style={{
              backgroundColor: "var(--bg-cta)",
              color: "var(--text-cta)",
            }}
          >
            <span>{overview.secondaryCtaLabel}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="flex flex-row flex-wrap gap-2 sm:flex-col sm:items-end">
          {overview.socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border px-3.5 py-1.5 text-[var(--font-size-xs)] font-[var(--font-weight-medium)] transition-colors duration-[var(--duration-fast)] hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-pill)",
                borderColor: "var(--border-subtle)",
                color: "var(--text-primary)",
              }}
            >
              <SocialIcon type={link.icon} />
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
