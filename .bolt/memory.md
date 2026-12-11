# Project memory

## Product intent & audience

- Single-page personal portfolio for a Full Stack Web Developer; target audience is recruiters, companies, and potential clients.
- Must feel custom/premium, not template-like. All personal info is placeholder until the owner edits `src/content.ts` (single source of editable content: name, email, socials, skills, projects, timeline).
- No CV/resume section, no fake links, testimonials, or invented experience — sections must degrade gracefully to professional-looking placeholders.

## Brand personality & voice

- Professional, confident, elegant; minimal copy with friendly invitation tone in Contact.
- Honest UX: disabled buttons show helpful hints rather than dead/fake links; form states show real success/error only.

## Visual design & UX direction

- Premium dark theme: deep charcoal/black background, indigo/cyan gradient accents, glassmorphism cards, rounded corners, generous spacing and clear hierarchy.
- Ambient animated gradient orbs + subtle grid backdrop (hero); floating glow elements elsewhere, kept subtle for performance.
- Typography: elegant, high-contrast headings vs muted body text.
- Interactions: scroll-triggered fade-ins, staggered card animations, hover lifts on skill/project cards, rotating gradient ring on profile placeholder, smooth scrolling, sticky navbar with active-section highlight; respects reduced-motion.
- Mobile-first responsive; hamburger menu under desktop widths; accessibility considered (semantic structure, focus states).

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + lucide-react; `@/` path alias for all imports; reusable section components.
- Architecture: design system first, then `src/content.ts` config + shared utilities, then section components, then SEO meta wiring.
- Contact form is backed by a real database (Supabase) via an insert-only migration — visitors can submit but not read messages; avoids fake success messages.
- SEO via page title/description meta in `App`.

## Open questions & assumptions

- Owner must confirm actual skill list (current tech cards are sample content, not claims of proficiency).
- Real name, email, GitHub/LinkedIn URLs, profile photo, and 3 project entries (names, descriptions, images, demo/repo links) are pending replacement in `src/content.ts`.
- Database/env vars for the contact form must exist in the deployment environment.
- No professional experience content yet — timeline shows placeholders until provided.