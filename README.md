# Smriti: India Remembers (स्मृति: भारत याद करता है)

A factual, bilingual (English + Hindi) digital archive and memorial documenting major terrorist attacks in India.

**Live Website:**
- **English:** https://smriti-olive.vercel.app/en
- **Hindi (हिन्दी):** https://smriti-olive.vercel.app/hi

---

## Archive Highlights

| 2008 Mumbai (26/11) | 2001 Parliament Attack | 2019 Pulwama (NH 44) |
| :---: | :---: | :---: |
| ![2008 Mumbai 26/11](public/images/2008-mumbai-26-11/taj-mahal-palace.jpg) | ![2001 Parliament Attack](public/images/2001-parliament-attack/sansad-bhavan.jpg) | ![2019 Pulwama](public/images/2019-pulwama/nh44-jammu-srinagar.jpg) |
| [View Record](https://smriti-olive.vercel.app/en/attacks/2008-mumbai-26-11) | [View Record](https://smriti-olive.vercel.app/en/attacks/2001-parliament-attack) | [View Record](https://smriti-olive.vercel.app/en/attacks/2019-pulwama) |

| 2025 Pahalgam | 2025 Delhi Red Fort | 2008 Jaipur |
| :---: | :---: | :---: |
| ![2025 Pahalgam](public/images/2025-pahalgam/pahalgam-baisaran-path.jpg) | ![2025 Delhi Red Fort](public/images/2025-delhi-red-fort-blast/red-fort-delhi.jpg) | ![2008 Jaipur](public/images/2008-jaipur-blasts/hawa-mahal-jaipur.jpg) |
| [View Record](https://smriti-olive.vercel.app/en/attacks/2025-pahalgam) | [View Record](https://smriti-olive.vercel.app/en/attacks/2025-delhi-red-fort-blast) | [View Record](https://smriti-olive.vercel.app/en/attacks/2008-jaipur-blasts) |

---

## Key Features
- **Bilingual (English + Hindi)**: Full static generation across `/en` and `/hi` routes.
- **Explore & Search**: Fuse.js search, multi-facet filters (year, state, type, organisation, legal status), sorting, Card/Table views, shareable filter URLs, and CSV/JSON open data export.
- **Interactive Map**: Clustered Leaflet map with local India state boundaries and direct Google Maps coordinate links.
- **Statistics**: Recharts visualizations by decade, state, and attack type.
- **Memorial Roll**: Searchable tribute to fallen security personnel and victims.
- **Judicial Accuracy**: Strict separation of *Court-proven*, *Claimed*, *Alleged*, *Unsolved*, and *Acquitted* records.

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
