# Project memory

## Product intent & audience

- Next.js marketing/agency-style website branded as **Optivance**.
- Public-facing site with marketing pages, footer branding, and a contact/CTA path ("Connect with us").
- User expects a polished, modern web presence that works across all devices.

## Brand personality & voice

- Modern, professional SaaS/agency feel; identity has shifted from indigo/violet to a warm charcoal/orange/gold palette (bold, warm, premium tone).
- CTA tone is direct and inviting ("Connect with us").

## Visual design & UX direction

- **Palette (user-mandated, current):** `#0F0A0A` (deep charcoal bg), `#1F1A17` (dark surface), `#F97316` (primary orange), `#FBBF24` (accent gold), `#F8FAFC` (off-white light accent/surface), `#A1A1AA` (muted zinc text). Theme tokens adapted for both dark and light modes.
- **Navbar:** rounded pill-shaped floating bar — brand left, links centered, theme toggle + "Connect with us" button right (per earlier reference image). Wired to existing pages.
- **Scrolling:** native scroll only. Avoid scroll libraries (Lenis/smooth-scroll wrappers) or scroll-linked effects that add lag — user previously complained about laggy wheel scrolling.
- **Responsiveness:** layouts must adapt cleanly across mobile, tablet, and desktop.
- Avoid hard-coded colors; use theme tokens so dark/light switching stays consistent.

## Decisions, constraints & rationale

- Removed Lenis wrapper from the page layout to restore native scrolling (root cause of earlier lag).
- **Palette replaced twice:** original indigo/violet set replaced with the new warm set this turn; all tokens, buttons, cards, navbar, service ribbon, forms, and accents updated; remaining hard-coded colors cleaned up. Build passes.
- Navbar rebuilt earlier as pill layout per reference; existing page routing kept intact.
- Old brand name and hard-coded accent colors (including footer) were cleaned up during that migration.

## Open questions & assumptions

- No `.bolt/prompt` present; no global user instructions on file.
- Exact navbar spacing/hover behavior may need confirmation on later passes.
- Light theme mapping of the new warm palette (which colors serve as bg vs. surface) is inferred; confirm contrast expectations with user if flagged.
- User has changed the palette repeatedly — expect possible further color iterations; keep tokenization robust.