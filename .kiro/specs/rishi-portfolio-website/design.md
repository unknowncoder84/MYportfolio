# Design Document: Rishi Portfolio Website

## Overview

A single-page portfolio website for Rishi Rohan Sawant built entirely with HTML, CSS, and vanilla JavaScript — no frameworks, no build tools, no external JS libraries. The site is delivered as one HTML file with embedded or linked CSS/JS.

The design philosophy is "premium dark developer aesthetic": deep navy background (`#0D1117`), electric blue accents (`#2563EB`), glassmorphism cards, particle canvas, cursor glow, and scroll-reveal animations powered by the Intersection Observer API.

All sections live on one scrollable page: Hero → About → Skills → Projects → Experience → Education → Contact → Footer.

---

## Architecture

The entire site is a single `index.html` file. There are no server-side components, no build pipeline, and no runtime dependencies beyond Google Fonts (loaded via `<link>`).

```
index.html
├── <head>
│   ├── Google Fonts (Inter / Space Grotesk)
│   └── <style> — all CSS (or <link> to style.css)
├── <body>
│   ├── #navbar
│   ├── #hero
│   ├── #about
│   ├── #skills
│   ├── #projects
│   ├── #experience
│   ├── #education
│   ├── #contact
│   ├── #footer
│   ├── #back-to-top
│   └── <script> — all JS (or <script src="main.js">)
```

### Rendering Model

- Static HTML rendered by the browser — no virtual DOM, no hydration.
- CSS handles all visual states (hover, active, responsive breakpoints).
- JavaScript handles: typewriter, scroll-reveal (IntersectionObserver), navbar active-link tracking, particle canvas, cursor glow, back-to-top visibility, and smooth scroll fallback.

### Dependency Map

| Concern | Technology |
|---|---|
| Fonts | Google Fonts CDN (`Inter`, `Space Grotesk`) |
| Icons | Unicode emoji or inline SVG (no icon library) |
| Animations | CSS keyframes + JS IntersectionObserver |
| Particles | HTML5 Canvas + vanilla JS |
| Form | HTML `<form>` (static, no backend) |

---

## Components and Interfaces

### 1. Navbar

- Fixed `position: fixed; top: 0` with `z-index: 1000`.
- Left: site name / logo text.
- Right: `<nav>` with anchor links (`href="#section-id"`).
- Scroll listener: adds `.scrolled` class at `scrollY > 50` → applies `backdrop-filter: blur(12px)` + darkened background.
- Active link: IntersectionObserver watches each section; when a section is ≥50% visible, the corresponding nav link gets `.active` class.
- Mobile: hamburger toggle (`☰`) collapses links into a dropdown.

### 2. Hero Section

- Full-viewport-height (`100vh`) flex container, centered content.
- Name `<h1>` fades in via CSS animation on page load (`@keyframes fadeInUp`).
- Typewriter: JS cycles through an array of role strings, writing/erasing characters with `setInterval`.
- Two CTA buttons: "View My Work" (smooth scroll to `#projects`) and "Download Resume" (`<a href="resume.pdf" download>`).
- Background: `<canvas id="particles">` absolutely positioned behind content.

### 3. Particle Canvas

- Vanilla JS draws N particles (dots) on a `<canvas>` that fills the hero section.
- Each particle has `{x, y, vx, vy, radius, opacity}`.
- `requestAnimationFrame` loop moves particles and draws connecting lines when distance < threshold.
- Canvas resizes on `window.resize`.

### 4. Cursor Glow

- A `<div id="cursor-glow">` with `position: fixed`, `pointer-events: none`, radial gradient, `border-radius: 50%`.
- `mousemove` listener updates `left`/`top` via CSS custom properties or direct style assignment.
- Hidden on touch devices via `@media (hover: none)`.

### 5. Scroll Reveal

- All animatable elements get class `.reveal` in HTML.
- One `IntersectionObserver` with `threshold: 0.15` watches all `.reveal` elements.
- When an element enters the viewport, `.reveal` → `.reveal.visible` triggers a CSS transition (`opacity 0 → 1`, `translateY(30px) → 0`).
- Staggered delays for skill pills and project cards via `--delay` CSS custom property set inline.

### 6. About Section

- Two-column layout on desktop (text left, stat cards right), single column on mobile.
- Four stat cards: glassmorphism style, each with a large number and label.
- Profile detail list: location, DOB, degree, CGPA.

### 7. Skills Section

- Six category groups, each with a heading and a flex-wrap row of Skill_Pills.
- Each pill: `<span class="skill-pill">emoji + text</span>`.
- Staggered scroll-reveal: each pill gets `style="--delay: Xms"` computed in JS or set in HTML.

### 8. Projects Section

- CSS Grid: `repeat(auto-fill, minmax(320px, 1fr))` — 2–3 columns on desktop, 1 on mobile.
- Each card: emoji icon, title, domain tag, description, tech stack tags, optional badge.
- LIVE_Badge: `<span class="badge live">● LIVE</span>` with `@keyframes pulse-green`.
- WIP_Badge: `<span class="badge wip">🚧 WIP</span>`.

### 9. Experience / Timeline Section

- Vertical line via `::before` pseudo-element on the container.
- Each entry is a `.timeline-item` with a dot marker and a glassmorphism card.
- Alternating left/right layout on desktop (`nth-child(odd)` left, `nth-child(even)` right).
- On mobile: all items left-aligned.
- Scroll-reveal: odd items slide from left, even items slide from right.

### 10. Education Section

- Two glassmorphism cards stacked vertically (or side-by-side on wide screens).
- Each card: institution name, degree/cert, year, CGPA where applicable.

### 11. Contact Section

- Left column: contact details (email, phone, GitHub, LinkedIn) with icon + text.
- Right column: `<form>` with Name, Email, Message fields + Submit button.
- Form is static (no backend); submit can open `mailto:` or show a "Thanks" message via JS.
- Social icons get `.glow-hover` class for hover effect.

### 12. Footer

- Simple centered bar: attribution text + small nav links.

### 13. Back-To-Top Button

- `<button id="back-to-top" aria-label="Back to top">↑</button>` fixed bottom-right.
- Scroll listener: visible when `scrollY > 300`, hidden otherwise (CSS `opacity` + `pointer-events`).
- Click: `window.scrollTo({ top: 0, behavior: 'smooth' })`.

---

## Data Models

All content is static and embedded directly in HTML. No JSON files, no API calls, no localStorage.

### Project Entry (HTML structure)

```html
<article class="project-card reveal" data-delay="0">
  <span class="project-icon">🤖</span>
  <span class="badge live">● LIVE</span>   <!-- optional -->
  <h3 class="project-title">Project Name</h3>
  <span class="domain-tag">AI / Automation</span>
  <p class="project-desc">One-line description.</p>
  <div class="tech-tags">
    <span>OpenAI</span><span>Node.js</span>
  </div>
</article>
```

### Timeline Entry (HTML structure)

```html
<div class="timeline-item reveal">
  <div class="timeline-dot"></div>
  <div class="timeline-card glass-card">
    <h3>Role / Achievement</h3>
    <span class="timeline-date">2023–Present</span>
    <p>Short description.</p>
  </div>
</div>
```

### Skill Pill (HTML structure)

```html
<span class="skill-pill reveal" style="--delay: 100ms">⚡ OpenAI</span>
```

### CSS Custom Properties (Design Tokens)

```css
:root {
  --bg-primary:    #0D1117;
  --bg-secondary:  #161B22;
  --accent:        #2563EB;
  --accent-light:  #3B82F6;
  --text-primary:  #F0F6FC;
  --text-secondary:#8B949E;
  --glass-bg:      rgba(22, 27, 34, 0.6);
  --glass-border:  rgba(48, 54, 61, 0.8);
  --glass-blur:    blur(12px);
  --radius-card:   12px;
  --radius-pill:   999px;
  --transition:    0.3s ease;
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property 1: Scroll-reveal elements become visible on viewport entry

*For any* element with the `.reveal` class, when the IntersectionObserver detects that element has entered the viewport (intersection ratio ≥ 0.15), the element SHALL have the `.visible` class added to it, transitioning from `opacity: 0; transform: translateY(30px)` to `opacity: 1; transform: translateY(0)`.

**Validates: Requirements 4.4, 5.4, 6.7, 8.3**

---

### Property 2: Timeline items animate from alternating directions

*For any* `.timeline-item` element at an odd DOM index (1st, 3rd, 5th…), its scroll-reveal animation SHALL originate from the left (`translateX(-40px)`). *For any* `.timeline-item` at an even DOM index (2nd, 4th…), its scroll-reveal animation SHALL originate from the right (`translateX(40px)`).

**Validates: Requirements 7.3**

---

### Property 3: Active nav link tracks the currently visible section

*For any* section on the page, when that section is the most prominently visible section in the viewport, exactly one nav link — the one whose `href` matches that section's `id` — SHALL have the `.active` class, and all other nav links SHALL NOT have the `.active` class.

**Validates: Requirements 1.6**

---

### Property 4: All glassmorphism cards have backdrop-filter applied

*For any* element with the `.glass-card` class, its computed CSS style SHALL include a `backdrop-filter` value with a blur of at least `10px`.

**Validates: Requirements 2.4**

---

### Property 5: Typewriter cycles through all defined role strings

*For any* string in the typewriter roles array (`["AI Developer", "Full-Stack Engineer", "IoT Builder", "Entrepreneur"]`), given sufficient elapsed time, the typewriter element SHALL display that string (or a character-by-character prefix of it during the typing phase).

**Validates: Requirements 3.2**

---

### Property 6: Every skill pill contains an emoji or icon character

*For any* element with the `.skill-pill` class, its text content SHALL begin with at least one emoji or icon character before the skill name text.

**Validates: Requirements 5.2**

---

### Property 7: Every project card contains all required sub-elements

*For any* element with the `.project-card` class, it SHALL contain: a project icon element, a title element (`h3`), a domain tag element, a description paragraph, and at least one tech stack tag element.

**Validates: Requirements 6.3**

---

### Property 8: Social icon hover states have a glow CSS rule

*For any* element with the `.social-icon` class, its CSS `:hover` rule SHALL define a `box-shadow` or `filter: drop-shadow(…)` property producing a visible glow effect.

**Validates: Requirements 9.6**

---

### Property 9: All images have alt text; all icon-only buttons have aria-label

*For any* `<img>` element in the document, its `alt` attribute SHALL be present and non-empty. *For any* `<button>` element whose visible text content is empty or icon-only, its `aria-label` attribute SHALL be present and non-empty.

**Validates: Requirements 11.3**

---

## Error Handling

Since this is a static client-side site with no backend, error handling is limited to graceful degradation:

| Scenario | Handling |
|---|---|
| Google Fonts fails to load | System font stack fallback: `font-family: 'Inter', 'Space Grotesk', system-ui, sans-serif` |
| Canvas API not supported | `<canvas>` element simply not rendered; hero section still displays correctly without particles |
| IntersectionObserver not supported (very old browsers) | All `.reveal` elements default to `opacity: 1; transform: none` via a feature-detect check: `if (!('IntersectionObserver' in window)) document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'))` |
| Contact form submission | Form has no backend; `submit` event is intercepted with `preventDefault()`, a thank-you message is shown inline, and the form is reset |
| Resume file missing | `<a href="resume.pdf" download>` gracefully results in a 404 — no JS error; user sees browser's default 404 |
| `mousemove` on touch device | Cursor glow is hidden via `@media (hover: none) { #cursor-glow { display: none } }` |

---

## Testing Strategy

### PBT Applicability Assessment

This feature is a static HTML/CSS/JS site. Most behavior is DOM structure, CSS rules, and simple JS logic (typewriter, scroll listeners, IntersectionObserver callbacks). Property-based testing IS applicable for the DOM/JS logic layer — specifically for properties that generalize across all elements of a given class (all `.reveal` elements, all `.project-card` elements, all `.skill-pill` elements, etc.).

PBT is NOT applicable for: CSS visual rendering, font loading, canvas particle animation, or form submission UX.

### Unit / Example Tests

These cover specific, deterministic assertions:

- Navbar contains exactly 7 section links
- Navbar `.scrolled` class toggled at `scrollY = 50` threshold
- Back-to-top button visibility toggled at `scrollY = 300` threshold
- Hero section contains name "Rishi Rohan Sawant", bio text, and both CTA buttons
- About section contains exactly 4 stat cards and all 4 profile detail fields
- Skills section contains exactly 6 category groups and all named skills
- Projects section contains exactly 7 project cards
- LIVE badge present on Sellectz and Business Management Tool cards
- WIP badge present on AI Influencer card
- LIVE badge has CSS animation defined
- Education section contains both expected cards
- Contact section contains email, phone, GitHub link, LinkedIn link, and form with 3 fields
- Footer contains attribution text and section nav links
- `<html>` or `<body>` has `scroll-behavior: smooth`

### Property-Based Tests

Using a property-based testing library (e.g., **fast-check** for JavaScript, run via a test runner like Vitest or Jest with `--run` for single execution):

Each property test runs a minimum of **100 iterations**.

| Property | Tag |
|---|---|
| P1: Scroll-reveal visibility | `Feature: rishi-portfolio-website, Property 1: reveal elements gain .visible on viewport entry` |
| P2: Timeline alternating direction | `Feature: rishi-portfolio-website, Property 2: timeline items animate from alternating directions` |
| P3: Active nav link tracks section | `Feature: rishi-portfolio-website, Property 3: active nav link tracks visible section` |
| P4: Glass cards have backdrop-filter | `Feature: rishi-portfolio-website, Property 4: glass cards have backdrop-filter` |
| P5: Typewriter cycles all roles | `Feature: rishi-portfolio-website, Property 5: typewriter cycles through all role strings` |
| P6: Skill pills have emoji | `Feature: rishi-portfolio-website, Property 6: skill pills contain emoji/icon` |
| P7: Project cards have all sub-elements | `Feature: rishi-portfolio-website, Property 7: project cards contain all required sub-elements` |
| P8: Social icons have glow hover | `Feature: rishi-portfolio-website, Property 8: social icon hover states have glow CSS rule` |
| P9: Accessibility attributes | `Feature: rishi-portfolio-website, Property 9: images have alt, icon buttons have aria-label` |

### Smoke Tests

- No script tags loading external JS frameworks (React, Vue, Angular, etc.)
- `IntersectionObserver` is instantiated in the JS source
- Site is delivered as a single `.html` file
- Google Fonts `<link>` tag present in `<head>`

### Test Environment

- DOM testing: jsdom (via Vitest/Jest) for unit and property tests
- Property-based library: **fast-check** (JavaScript)
- Run command: `vitest --run` (single execution, no watch mode)
- Visual/responsive testing: manual browser testing at 320px, 768px, 1280px viewports
