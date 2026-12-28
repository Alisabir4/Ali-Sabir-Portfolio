# Furra-X Technology

Responsive company website for Furra-X Technology, built with React, TypeScript, Vite, and React Router. It includes six dedicated pages, an interactive workflow preview, and a portfolio of AI and software projects.

The pages are available at `/`, `/services`, `/solutions`, `/projects`, `/about`, and `/contact`. Each path renders its own page and can be opened or refreshed directly.

## Requirements

- Node.js 20 or later
- pnpm 9 or later (or npm)

## Run locally

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Configure contact details

Edit `src/config.ts` to set the public business email, LinkedIn URL, and GitHub URL. All public contact details are centralized there.

The Project Inquiry form submits JSON with a POST request to the FormSubmit AJAX endpoint configured in `src/config.ts`. The default endpoint sends inquiries to the company email. To change it, set `VITE_CONTACT_FORM_ENDPOINT` in `.env.local` (see `.env.example`). No API key is required. The page reports success only when the endpoint returns a successful HTTP response with a positive JSON `success` value. FormSubmit may ask the inbox owner to activate a new form the first time it is used; until activation, visitors see an error and can use the email fallback.

## Build

```bash
pnpm build
pnpm preview
```

The production site is generated in `dist/`.

## Notes

- Project cards link only to the three supplied, verified live demo URLs. Other project cards remain preview-only until a verified URL is configured.
- The interactive workflow examples are illustrative business process concepts; they do not claim customer deployments or results.
- Three.js and React Three Fiber power a lazy-loaded, low-detail desktop hero scene. On mobile, with reduced-motion settings, or when WebGL is unavailable, a CSS illustration is shown instead.
- Framer Motion powers section reveals, route transitions, the mobile menu, interactive card tilt, and workflow demonstrations. Motion follows the reduced-motion browser preference.
- Update `src/config.ts` with real contact and social details before launch.

## Dependencies

- `@react-three/fiber` and `three` render the optional 3D hero scene.
- `@types/three` provides Three.js types for the TypeScript scene.
- `framer-motion` powers motion and interactive transitions.
- `react-router-dom` handles page routes and in-app navigation.
