# Project memory

## Product intent & audience

- Next.js marketing/agency-style website branded as **Optivance** (brand renamed this turn; no old name references should remain).
- Public-facing site with marketing pages, footer branding, and a contact/CTA path ("Connect with us").
- User expects a polished, modern web presence that works across all devices.

## Brand personality & voice

- Modern, professional SaaS/agency feel; indigo/violet palette signals a tech-forward identity.
- CTA tone is direct and inviting ("Connect with us").

## Visual design & UX direction

- **Palette (user-mandated):** `#0B0F19` (dark bg), `#1E1F2E` (surface), `#6366F1` (primary indigo), `#A78BFA` (accent violet), `#E0E7FF` (light accent/surface), `#94A3B8` (muted text). Theme tokens must adapt for both dark and light modes.
- **Navbar:** rounded pill-shaped floating bar — brand left, links centered, theme toggle + "Connect with us" button right (per user-provided reference image). Wired to existing pages.
- **Scrolling:** native scroll only. Avoid scroll libraries (Lenis/smooth-scroll wrappers) or scroll-linked effects that add lag — user explicitly complained about laggy wheel scrolling.
- **Responsiveness:** layouts must adapt cleanly across mobile, tablet, and desktop.
- Avoid hard-coded colors; use theme tokens so dark/light switching stays consistent.

## Decisions, constraints & rationale

- Removed Lenis wrapper from the page layout to restore native scrolling (root cause of the laggy feel).
- Replaced all prior palette colors with the user-supplied set; tokenized for theme support.
- Rebuilt navbar as pill layout per reference; kept existing page routing intact.
- Cleaned up old brand name and hard-coded accent colors (including footer) during migration.

## Open questions & assumptions

- No `.bolt/prompt` present; no global user instructions on file.
- Reference image for navbar seen only this turn; exact spacing/hover behavior may need confirmation on later passes.
- Light theme mapping of the palette (which colors serve as bg vs. surface) is inferred; confirm contrast expectations with user if flagged.