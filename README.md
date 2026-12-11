# Smriti: India Remembers (स्मृति: भारत याद करता है)

A factual, bilingual (English + Hindi) digital archive and memorial documenting major terrorist attacks in India.

## Tech Stack
- **Framework**: Next.js 16 (App Router, Static Generation)
- **Language**: TypeScript + Zod schema validation
- **Styling**: Tailwind CSS v4 ("Memorial Museum" Light default + optional Dark mode)
- **Visuals & Interactivity**: Framer Motion, Leaflet + `leaflet.markercluster` + local India GeoJSON boundaries, Recharts, Fuse.js

## Local Development

```bash
npm install
npm run validate   # Validates all JSON records and local images against Zod schema
npm run build      # Builds all static /en and /hi pages
npm run start      # Serves production build at http://localhost:3000
```

## How to Add a New Attack Entry

1. **Create the JSON file** at `src/data/attacks/<slug>.json` following `AttackSchema` in `src/lib/schema.ts`.
2. **Verify sources**:
   - Prefer Supreme Court / High Court judgments, NIA/CBI chargesheets, MHA/PIB releases, then SATP / GTD / reputed newspapers.
   - A `verified: true` entry **must** have at least 2 checkable sources in `sources[]`. Otherwise set `verified: false` and leave unconfirmed fields empty.
   - If sources disagree on casualty counts, provide `{ "min": ..., "max": ..., "note": { "en": "...", "hi": "..." } }`.
3. **Add open-licence images**:
   - Place Wikimedia Commons or government open-licence images in `public/images/<slug>/`.
   - Record `alt`, `caption`, `credit`, `licence`, and `url` for every image.
4. **Attackers and Accused (`people[]`)**:
   - Use only names from court judgments, NIA/CBI/police records, or official statements.
   - `status` must be one of: `Killed during attack`, `Convicted`, `Accused/Under trial`, `Absconding/Wanted`, `Acquitted`.
   - Persons marked `Acquitted` are automatically rendered in a separate judicial section without photos.
5. **Validate and build**:
   ```bash
   npm run validate && npm run build
   ```
