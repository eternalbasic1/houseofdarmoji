# House of Darmoji — Content-first studio design

## Preserve the business story

The original positioning, seven-section order, founder bios and links, venture descriptions, process, philosophy and contact information are the source of truth. Structured content is preserved in `src/lib/content.ts`. Section components remain in `src/sections`.

## Visual language

Ink/navy `#0c0d14`, plum-tinted `#10111a` section bands, warm white `#f4f0e9`, champagne `#ddc8a3` for actions and limited accents, muted lavender `#c6b4d9`, and soft emerald for shipped status. Use warm metals selectively, never as a large decorative object. Manrope Variable is self-hosted; Georgia italic is reserved for the Darmoji wordmark and a few editorial accents.

A text-led hero pairs the original headline with original positioning and calls to action. No calendar-like progress grid, oversized right-hand monogram, fake product screenshots, decorative 3D, or filler dashboard. Keep the small original logo in navigation and footer.

## Layout and hierarchy

1200px content width; 48px desktop and 20px mobile gutters. Sections use 100/80/64px spacing. Body copy uses comfortable measure and generous line height. Vary layout according to content rather than repeating bordered cards: open story columns, understated founder profiles, expandable process stages, and spacious venture rows. Shared headings, color roles, controls and spacing remain consistent.

Champagne pill actions and quiet underlined secondary links have clear hover, active and focus states. Avoid overlapping layers, scroll hijacking, cursor effects and automatic moving content. The only raised panel is the functional contact form.

## Meaningful interaction

- Native, keyboard-accessible details elements expose the original process stage descriptions.
- Venture status filters show All ventures, Shipped or In ideation with an announced result count.
- Sticky navigation retains all original section anchors and highlights the active section; mobile menu supports Escape.
- Visible form labels, validation and feedback. Web3Forms when configured; otherwise explicitly offer an email draft. Never imply a message was sent when it was not.
- Progress remains inside The 25 Challenge and describes shipped products, not commercial validation.

## Rendering and accessibility

Next.js server-rendered sections; only navigation, venture filtering and form handling need client boundaries. No remote font requests. Reduced-motion preferences disable transitions. Check tablet and narrow mobile views for overflow, wrapped controls, readable copy, and comfortable touch targets.

Inspired by the design-document discipline of https://github.com/VoltAgent/awesome-design-md; use original content and brand decisions rather than reproducing another brand.

## React Bits animation pass

User-authorized additions: transparent Web Threads across the hero in muted violet/champagne; one capped Magnet CTA; a one-time blur-style heading entrance; rolling desktop navigation labels and staggered mobile link entry. No layout space is reserved for the canvas. Keep a dark scrim behind readable copy, a reduced-motion static fallback, and the original content/section structure. Provenance and selection notes are in `src/components/react-bits/README.md`.
