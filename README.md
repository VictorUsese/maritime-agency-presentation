# Maritime Website Design Presentation

Three responsive, presentation-ready maritime agency website concepts, built with React, TypeScript, Vite, Tailwind CSS, Lucide React and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The home page is the concept presentation. Each concept is available at `/concept-a`, `/concept-b` and `/concept-c`. Create a production build with `npm run build`; serve that build with `npm run preview`.

## Project structure

- `src/App.tsx` — presentation gallery, shared prototype sections, interactions and concept-specific content
- `src/styles.css` — responsive presentation and three distinct design systems
- `src/main.tsx` — React entry point
- `index.html` — Vite document shell

Concept A uses navy, ivory and gold with structured corporate styling. Concept B uses deep navy, teal and a connected logistics feel. Concept C uses charcoal, ivory and muted gold with restrained premium typography. Shared content includes editable sample service scope, unconfirmed coverage and contact placeholders, a clearly illustrative testimonial and a non-transmitting demo form with browser validation and success feedback. Service cards expand when selected; navigation supports mobile menus and anchor sections.

## Notes

Company name, contact details, service scope and operating coverage are illustrative and require client confirmation. Photos are loaded from Unsplash at runtime; an internet connection is needed to display them. Homepage screenshots are not included because no screenshot tooling is configured in this workspace.
# maritime-agency-presentation
