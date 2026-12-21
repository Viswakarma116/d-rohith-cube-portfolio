# Architecture & Design — D. Rohith Designer & World Index

## Architecture

A standalone static frontend served by a small dependency-free Node development server, with a deterministic file-copy build to `dist`. It needs no account system, backend, database, or external API. The site is one route with `public/manus-routes.json` as its source route manifest. The profile portrait is a local optimized WebP in `public/images/`; game-inspired cube landscapes are served through the site's managed public-media paths.

### Structure
- `index.html`: semantic page shell, navigation, cube worlds, profile/about, skills, work, toolkit, contact handoff, note dialog, crawler-visible metadata, canonical/social preview tags, and Schema.org JSON-LD.
- `src/styles.css`: responsive art direction, CSS 3D cube geometry, portfolio sections, motion, and reduced-motion fallback.
- `src/main.js`: shared active-world state, chapter scrolling, keyboard and pointer input, and field-note dialog behavior.
- `public/images/`: local profile and brand imagery.
- `public/manus-routes.json`: route manifest for the root page.
- `public/sitemap.xml` and `public/robots.txt`: explicit search-discovery documents for the public root route.
- `scripts/server.mjs` and `scripts/build.mjs`: preview server and static artifact builder.

### Search and share metadata
The single public route declares the known canonical domain, descriptive title/description, indexable robots directives, Open Graph and Twitter Card values, and a ProfilePage whose main entity is D. Rohith. The existing optimized local portrait is the absolute public preview image. Keep these in initial HTML and only describe facts stated on the page or in the supplied reference. The explicit sitemap and robots file both point to that canonical route.

## Design

### Style directions considered
- **Editorial portfolio with cinematic cube:** retain the game-inspired central cube while adopting the linked portfolio's personal bio, work and violet-to-pink accents. **Selected.**
- Minimal design résumé: portrait, skills and selected projects with little world-building.
- Full neon arcade: bright gradients and dense motion would compete with both the cube and work examples.

### Design Movement
A personal UI/UX portfolio framed by a restrained game-console index. The profile sections use the reference site's softer violet/pink identity; the featured worlds retain a cinematic, instrument-like stage.

### Core Principles
1. Make the cube and its three featured worlds the first-screen centerpiece.
2. Bring D. Rohith's designer identity, source-page biography, skills, work examples and toolkit into the same portfolio.
3. Keep the information hierarchy and navigation usable on desktop and mobile.
4. Keep named commercial games as inspiration references, never personal authorship claims.

### Color Philosophy
Deep plum-charcoal gives the portfolio the same atmospheric base as the source. Lavender carries navigation and active interaction. Rose highlights personal identity and work. A small warm amber note remains available for chapter and world accents.

### Layout Paradigm
A persistent two-column cube-and-chapter experience opens the page. A scrollable editorial portfolio follows with a portrait biography, skills, selected work, toolset, and a link back to the supplied full-profile page. On small screens, the cube stage becomes compact and sticky, while the profile sections stack.

### Signature Elements
- CSS perspective cube with image-backed worlds, metal-like caps, glass trim, and progress controls.
- Lavender-to-pink title gradient and small section labels inspired by the linked profile.
- Portrait panel, slim gradient skill bars, and divided project-list rows.

### Interaction Philosophy
Use click/tap, keyboard arrows, swipe, a wheel gesture on the cube, and ordinary page scrolling to change worlds. Keep the cube, chapter copy, and progress state synchronized. The portfolio navigation uses real section anchors. The external full-profile link is explicit.

### Animation
Use a short cubic-bezier cube rotation and restrained opacity shifts. Avoid autoplay, flashing accents, and trapping scroll. Reduce motion on request.

### Typography System
Use a high-contrast sans-serif for headings and reading copy, with monospace for chapter numbers, metadata, skill ratings, and interface labels. Gradient color is limited to selected headings and strong callouts.

### Brand Essence
A personal design profile with an interactive window into three evocative game worlds. Personality: thoughtful, atmospheric, precise.

### Brand Voice
Direct and human, with concise descriptions. Do not invent credentials, projects, roles, or contact links beyond the user-provided source page.

### Wordmark & Logo
Use the site's original tracked D. ROHITH wordmark with its small cube/reticle mark. This is distinct from the source site's platform branding and FaceVision.

### Signature Brand Colors
Lavender `#C5A4FF` and rose `#F0A0D1`, on deep plum-charcoal `#100D16`.

## Content provenance
The profile bio, skill list, portfolio project titles and summaries, toolkit descriptions, and portrait came from the user-provided reference URL. See `reference-notes.md`. Do not copy its placeholder email or generic social URLs into this site.
