# Architecture & Design — D. Rohith Cube Portfolio

## Architecture

A standalone static frontend served through Vite on the managed Webdev preview port. The product needs no account, server, database, or external API. Keep all application code and generated image assets in this project's own directory. The page is a single route with a source route manifest at `public/manus-routes.json`.

### Structure
- `index.html`: semantic page shell, metadata, accessible navigation and project-content mounts.
- `src/styles.css`: responsive art direction, 3D cube geometry, motion, and reduced-motion fallback.
- `src/main.js`: project state, cube rotation, scroll/section synchronization, keyboard and pointer input, and focus-conscious updates.
- `public/images/`: original generated environment art, one image per featured world.
- `public/manus-routes.json`: route manifest for the site's root page.

## Design

### Style directions considered
- **Cinematic console / editorial HUD:** tactile dark materials, restrained amber/cyan, focused 3D object, purposeful instrumentation. **Selected.**
- Gallery archive: image-first exhibition cards and quiet museum typography.
- Neon arcade: high-saturation glow, dense graphic overlays and playful controls.

### Design Movement
A premium game-console interface interpreted as an editorial exhibition: part precision instrument, part atmospheric film title sequence.

### Core Principles
1. Make the central cube the unmistakable first-screen focal point.
2. Keep interface chrome sparse, useful, and legible against image and metal.
3. Let input feel tactile and predictable; motion must be short, controllable, and optional.
4. Treat the named commercial titles as inspirations/features, never as personal authorship or portfolio credentials.

### Color Philosophy
Near-black charcoal establishes a quiet stage. Cyan describes navigation and technical signal; amber marks the active selection and warm worlds. Accent colors remain restrained so the art supplies emotional variety.

### Layout Paradigm
A wide immersive canvas with the cube as a persistent visual anchor and editorial chapter panels beside or beneath it. The page scrolls through three project-inspired chapters while the stage holds its position; desktop uses a two-column stage/content arrangement and mobile moves controls and copy into a compact stacked flow.

### Signature Elements
- Four-sided perspective cube with glass/metal trim, image-backed world panels, and softly lit bevels.
- Thin orbital/reticle marks and a small numbered chapter signal, used as interface details rather than decoration.
- Monospaced micro-labels paired with a confident editorial display face.

### Interaction Philosophy
Scroll between chapters, click/tap previous or next, swipe the cube, or use left/right arrow keys. One explicit active chapter stays synchronized with the cube rotation, label, short atmospheric copy, and progress markers. Controls are named for assistive technology. At reduced motion, changes are immediate and visual rotation is minimized; no auto-rotation.

### Animation
Use a smooth 650–850 ms cubic-bezier cube rotation and short-opacity crossfade for copy. Avoid continuous movement, spring overshoot, rapid flashes, and scroll hijacking. When reduced motion is requested, suppress transitions and scroll smoothly only if user-initiated motion remains appropriate.

### Typography System
Use a high-contrast system sans-serif display treatment with a legible system sans body and system monospace for serial numbers, labels, and status. Reserve oversized text for short headlines, and keep body copy to concise readable measure.

### Brand Essence
A personal index of cinematic worlds, composed for D. Rohith and made navigable through one physical-feeling object. Personality: atmospheric, precise, curious.

### Brand Voice
Short, evocative, composed; never claim commercial authorship or invent credentials.
- “Choose a world. Follow the signal.”
- “Three distinct horizons. One turn at a time.”

### Wordmark & Logo
Set `D. ROHITH` as a compact custom-tracked wordmark beside a small framed four-notch cube/reticle mark. This is original site identity, not FaceVision branding.

### Signature Brand Color
Signal cyan `#8CE7E5`, used sparingly for interaction cues.
