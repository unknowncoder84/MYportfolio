# Implementation Plan: Rishi Portfolio Website

## Overview

Build a single `index.html` file (with embedded or linked CSS/JS) for Rishi Rohan Sawant's portfolio. Implementation proceeds section-by-section, wiring each piece together incrementally. A Vitest + fast-check test suite validates DOM structure and JS behaviour properties.

## Tasks

- [x] 1. Project scaffold and design system
  - Create `index.html` with `<head>` boilerplate: charset, viewport meta, Google Fonts link (`Inter` / `Space Grotesk`), and a `<link>` to `style.css` (or opening `<style>` block)
  - Define all CSS custom properties (design tokens) in `:root`: `--bg-primary`, `--bg-secondary`, `--accent`, `--accent-light`, `--text-primary`, `--text-secondary`, `--glass-bg`, `--glass-border`, `--glass-blur`, `--radius-card`, `--radius-pill`, `--transition`
  - Write base reset and global styles: `box-sizing`, `margin`, `padding`, `font-family`, `background-color`, `color`, `scroll-behavior: smooth`
  - Write `.glass-card` utility class with `backdrop-filter: blur(12px)`, semi-transparent background, and 1px soft border
  - Write `.reveal` / `.reveal.visible` CSS transition rules (`opacity 0→1`, `translateY(30px)→0`)
  - Write `.badge.live` keyframe pulse-green animation and `.badge.wip` static style
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 11.1, 11.4_

- [x] 2. Navbar
  - [x] 2.1 Write Navbar HTML structure
    - `<header id="navbar">` fixed top, z-index 1000, with logo text left and `<nav>` links right
    - Include anchor links to `#hero`, `#about`, `#skills`, `#projects`, `#experience`, `#education`, `#contact`
    - Add hamburger `<button aria-label="Toggle menu">☰</button>` for mobile
    - _Requirements: 1.1, 1.2, 1.3, 11.3_
  - [x] 2.2 Write Navbar CSS
    - Sticky layout, flex row, responsive hamburger collapse
    - `.scrolled` class rule: `backdrop-filter: blur(12px)` + darkened background
    - `.active` class rule: accent underline or highlight on nav link
    - _Requirements: 1.5, 2.5_
  - [x] 2.3 Write Navbar JavaScript
    - Scroll listener: add/remove `.scrolled` at `scrollY > 50`
    - IntersectionObserver on each section: set `.active` on matching nav link, remove from others
    - Hamburger toggle: show/hide nav links on mobile
    - _Requirements: 1.4, 1.5, 1.6_
  - [x] 2.4 Write property test for active nav link tracking (Property 3)
    - **Property 3: Active nav link tracks the currently visible section**
    - **Validates: Requirements 1.6**

- [x] 3. Back-to-top button
  - [x] 3.1 Write Back-to-top HTML and CSS
    - `<button id="back-to-top" aria-label="Back to top">↑</button>` fixed bottom-right
    - CSS: hidden by default (`opacity: 0; pointer-events: none`), visible class transition
    - _Requirements: 1.7, 11.3_
  - [x] 3.2 Write Back-to-top JavaScript
    - Scroll listener: toggle visible state at `scrollY > 300`
    - Click handler: `window.scrollTo({ top: 0, behavior: 'smooth' })`
    - _Requirements: 1.7, 1.8, 1.9_

- [x] 4. Cursor glow and particle canvas
  - [x] 4.1 Write cursor glow HTML and CSS
    - `<div id="cursor-glow">` fixed, `pointer-events: none`, radial gradient, `border-radius: 50%`
    - Hide via `@media (hover: none)` for touch devices
    - _Requirements: 2.8_
  - [x] 4.2 Write cursor glow JavaScript
    - `mousemove` listener updating `left`/`top` style
    - _Requirements: 2.8_
  - [x] 4.3 Write particle canvas JavaScript
    - `<canvas id="particles">` absolutely positioned in hero
    - Particle objects `{x, y, vx, vy, radius, opacity}`, `requestAnimationFrame` loop, connecting lines within threshold distance
    - `resize` listener to resize canvas
    - _Requirements: 2.7, 3.6_

- [x] 5. Hero section
  - [x] 5.1 Write Hero HTML structure
    - `<section id="hero">` 100vh flex container
    - `<h1>` with name, `<span id="typewriter">` for animated roles, bio paragraph, two CTA buttons
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5_
  - [x] 5.2 Write Hero CSS
    - Full-viewport height, centered flex layout, fade-in `@keyframes fadeInUp` on `<h1>`
    - CTA button styles with hover glow/scale effect
    - _Requirements: 2.5, 3.1_
  - [x] 5.3 Write typewriter JavaScript
    - Cycle through `["AI Developer", "Full-Stack Engineer", "IoT Builder", "Entrepreneur"]`
    - Character-by-character write/erase with `setInterval`, 2.5-second hold between titles
    - _Requirements: 3.2_
  - [x] 5.4 Write property test for typewriter cycling (Property 5)
    - **Property 5: Typewriter cycles through all defined role strings**
    - **Validates: Requirements 3.2**

- [x] 6. About section
  - [x] 6.1 Write About HTML structure
    - `<section id="about">` two-column layout: text + bio left, stat cards right
    - Four `.glass-card` stat cards: "10+ Projects Built", "2x Avishkar District Finalist", "Live Clients Served", "Started Age 19"
    - Profile detail list: location, DOB, degree, CGPA
    - Add `.reveal` class to stat cards
    - _Requirements: 4.1, 4.2, 4.3_
  - [x] 6.2 Write About CSS
    - Two-column desktop layout, single-column mobile
    - Stat card sizing and typography
    - _Requirements: 2.6_
  - [x] 6.3 Write unit test for About section structure
    - Assert exactly 4 stat cards present and all 4 profile detail fields present
    - _Requirements: 4.2, 4.3_

- [x] 7. Skills section
  - [x] 7.1 Write Skills HTML structure
    - `<section id="skills">` with six category groups
    - Each group: heading + flex-wrap row of `<span class="skill-pill reveal">emoji + name</span>`
    - Inline `style="--delay: Xms"` on each pill for staggered reveal
    - Include all skills per category as specified in requirements
    - _Requirements: 5.1, 5.2, 5.3_
  - [x] 7.2 Write Skills CSS
    - `.skill-pill` styles: rounded pill, accent border, padding, font size
    - Staggered reveal via `transition-delay: var(--delay)`
    - _Requirements: 5.4_
  - [x] 7.3 Write property test for skill pill emoji (Property 6)
    - **Property 6: Every skill pill contains an emoji or icon character**
    - **Validates: Requirements 5.2**

- [x] 8. Projects section
  - [x] 8.1 Write Projects HTML structure
    - `<section id="projects">` CSS Grid container
    - Seven `<article class="project-card glass-card reveal">` elements with all required sub-elements: emoji icon, `<h3>` title, domain tag, description `<p>`, tech stack tags
    - Apply `.badge.live` to Sellectz and Business Management Tool; `.badge.wip` to AI Influencer
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6_
  - [x] 8.2 Write Projects CSS
    - `grid-template-columns: repeat(auto-fill, minmax(320px, 1fr))` for responsive grid
    - Card hover effect: glow border or scale transform
    - _Requirements: 2.5, 6.1_
  - [x] 8.3 Write property test for project card sub-elements (Property 7)
    - **Property 7: Every project card contains all required sub-elements**
    - **Validates: Requirements 6.3**
  - [x] 8.4 Write unit tests for project badges
    - Assert LIVE badge on Sellectz and Business Management Tool
    - Assert WIP badge on AI Influencer
    - Assert LIVE badge has CSS animation defined
    - _Requirements: 6.4, 6.5, 6.6_

- [x] 9. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Experience / Timeline section
  - [x] 10.1 Write Experience HTML structure
    - `<section id="experience">` with vertical timeline container
    - Five `.timeline-item.reveal` entries with `.timeline-dot` and `.glass-card` content
    - Entries: Freelance Full-Stack Developer, Avishkar Finalist ×2, Startup Pitching Finalist, ISRO Hackathon, Arosal B2B Entrepreneur
    - _Requirements: 7.1, 7.2_
  - [x] 10.2 Write Experience CSS
    - Vertical line via `::before` pseudo-element on container
    - Alternating left/right layout on desktop (`nth-child(odd)` left, `nth-child(even)` right)
    - Mobile: all items left-aligned
    - `.timeline-item.reveal` slide-from-left for odd, slide-from-right for even
    - _Requirements: 7.1, 7.3_
  - [x] 10.3 Write property test for timeline alternating direction (Property 2)
    - **Property 2: Timeline items animate from alternating directions**
    - **Validates: Requirements 7.3**

- [x] 11. Education section
  - [x] 11.1 Write Education HTML structure
    - `<section id="education">` with two `.glass-card.reveal` elements
    - Card 1: B.Sc Computer Science — V.K. Krishna Menon College, CGPA 8.05, 2023–2026
    - Card 2: AI — I.T. Daksh 2025 certification
    - _Requirements: 8.1, 8.2_
  - [x] 11.2 Write unit test for Education section
    - Assert both expected education cards are present
    - _Requirements: 8.1, 8.2_

- [x] 12. Contact section
  - [x] 12.1 Write Contact HTML structure
    - `<section id="contact">` two-column layout
    - Left: email, phone, GitHub link, LinkedIn link — each with `.social-icon.glow-hover`
    - Right: `<form class="glass-card">` with Name, Email, Message fields and Submit button
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_
  - [x] 12.2 Write Contact CSS
    - `.glow-hover:hover` rule with `box-shadow` or `filter: drop-shadow(…)` glow
    - Form field styles consistent with design system
    - _Requirements: 9.6_
  - [x] 12.3 Write Contact form JavaScript
    - Intercept `submit` event with `preventDefault()`
    - Show inline thank-you message and reset form
    - _Requirements: 9.5_
  - [x] 12.4 Write property test for social icon glow hover (Property 8)
    - **Property 8: Social icon hover states have a glow CSS rule**
    - **Validates: Requirements 9.6**
  - [x] 12.5 Write unit test for Contact section content
    - Assert email, phone, GitHub link, LinkedIn link, and form with 3 fields are present
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5_

- [x] 13. Footer
  - Write `<footer id="footer">` with attribution text "Built by Rishi Rohan Sawant · 2025" and small nav links to main sections
  - _Requirements: 10.1, 10.2_

- [x] 14. Scroll-reveal wiring
  - [x] 14.1 Write IntersectionObserver scroll-reveal JavaScript
    - Single observer with `threshold: 0.15` watching all `.reveal` elements
    - On entry: add `.visible` class; apply `transition-delay` from `--delay` custom property
    - Feature-detect fallback: if `IntersectionObserver` not supported, add `.visible` to all `.reveal` elements immediately
    - _Requirements: 4.4, 5.4, 6.7, 7.3, 8.3, 11.2_
  - [x] 14.2 Write property test for scroll-reveal visibility (Property 1)
    - **Property 1: Scroll-reveal elements become visible on viewport entry**
    - **Validates: Requirements 4.4, 5.4, 6.7, 8.3**

- [x] 15. Accessibility and smoke checks
  - [x] 15.1 Audit and fix accessibility attributes
    - Ensure all `<img>` elements have non-empty `alt` attributes
    - Ensure all icon-only `<button>` elements have `aria-label` attributes
    - _Requirements: 11.3_
  - [x] 15.2 Write property test for accessibility attributes (Property 9)
    - **Property 9: All images have alt text; all icon-only buttons have aria-label**
    - **Validates: Requirements 11.3**
  - [x] 15.3 Write glass-card backdrop-filter property test (Property 4)
    - **Property 4: All glassmorphism cards have backdrop-filter applied**
    - **Validates: Requirements 2.4**
  - [x] 15.4 Write smoke tests
    - Assert no external JS framework `<script>` tags present
    - Assert `IntersectionObserver` is instantiated in JS source
    - Assert Google Fonts `<link>` tag present in `<head>`
    - Assert `scroll-behavior: smooth` present in CSS
    - _Requirements: 11.1, 11.2_

- [x] 16. Test suite setup
  - [x] 16.1 Initialise test environment
    - Create `package.json` with `vitest` and `fast-check` as dev dependencies, and `jsdom` as test environment
    - Create `vitest.config.js` with `environment: 'jsdom'`
    - Create `tests/portfolio.test.js` (or `.spec.js`) as the single test file importing the built `index.html` via `fs.readFileSync` and parsing with jsdom's `DOMParser` or `JSDOM`
    - _Requirements: 11.1_
  - [x] 16.2 Wire all unit and property tests into the test file
    - Import `fc` from `fast-check`
    - Implement all unit tests listed in tasks 6.3, 8.3, 8.4, 11.2, 12.5, 15.4
    - Implement all property tests listed in tasks 2.4, 5.4, 7.3, 10.3, 12.4, 14.2, 15.2, 15.3
    - Each property test runs minimum 100 iterations via `fc.assert(fc.property(…), { numRuns: 100 })`
    - _Requirements: 11.1_

- [x] 17. Final checkpoint — Ensure all tests pass
  - Run `vitest --run` and confirm all tests pass. Ask the user if any questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties across all matching DOM elements
- Unit tests validate specific content, counts, and edge cases
