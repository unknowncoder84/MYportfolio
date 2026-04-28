# Requirements Document

## Introduction

A modern, single-page portfolio website for Rishi Rohan Sawant, a Computer Science undergraduate. The site uses HTML, CSS, and vanilla JavaScript only. It features a dark premium aesthetic with glassmorphism cards, smooth animations, and a developer/AI builder identity. The site is fully responsive and showcases projects, skills, experience, and contact information.

## Glossary

- **Portfolio_Site**: The single HTML/CSS/JS portfolio website being built
- **Hero_Section**: The first visible section containing name, typewriter, bio, and CTAs
- **Navbar**: The sticky top navigation bar
- **Typewriter**: The animated text component cycling through role titles
- **Glassmorphism_Card**: A UI card with `backdrop-filter: blur`, semi-transparent background, and soft border
- **Scroll_Reveal**: Animation triggered by the Intersection Observer API when elements enter the viewport
- **LIVE_Badge**: A pulsing green badge indicating a project is deployed and in production
- **WIP_Badge**: A badge indicating a project is currently in progress
- **Back_To_Top**: A button that scrolls the user back to the top of the page
- **Timeline**: A vertical line with dot markers used in the Experience section
- **Skill_Pill**: A small rounded tag representing a single skill or technology

---

## Requirements

### Requirement 1: Page Structure and Navigation

**User Story:** As a visitor, I want a sticky navigation bar with smooth scroll links, so that I can jump to any section quickly.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL include a sticky Navbar fixed to the top of the viewport at all times.
2. THE Navbar SHALL display "Rishi Rohan Sawant" or a logo on the left and navigation links on the right.
3. THE Navbar SHALL contain links to: Hero, About, Skills, Projects, Experience, Education, and Contact sections.
4. WHEN a visitor clicks a nav link, THE Portfolio_Site SHALL smoothly scroll to the corresponding section.
5. WHEN the visitor scrolls past 50px from the top, THE Navbar SHALL apply a blurred, darkened background using `backdrop-filter`.
6. WHEN the visitor scrolls through sections, THE Navbar SHALL highlight the nav link corresponding to the currently visible section.
7. THE Portfolio_Site SHALL include a Back_To_Top button that becomes visible after the visitor scrolls 300px down.
8. WHEN the visitor clicks the Back_To_Top button, THE Portfolio_Site SHALL smoothly scroll to the top of the page.
9. THE Portfolio_Site SHALL use smooth scroll behaviour throughout via `scroll-behavior: smooth` or equivalent JavaScript.

---

### Requirement 2: Visual Design System

**User Story:** As a visitor, I want a visually premium dark-themed design, so that the portfolio feels professional and modern.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL use a dark background color of `#0D1117` or equivalent deep navy/charcoal as the base.
2. THE Portfolio_Site SHALL use `#2563EB` as the primary electric blue accent color with sky blue highlights.
3. THE Portfolio_Site SHALL load the "Inter" or "Space Grotesk" font from Google Fonts and apply it globally.
4. THE Portfolio_Site SHALL render Glassmorphism_Cards using `backdrop-filter: blur(10px)` or greater, a semi-transparent background, and a soft 1px border.
5. WHEN a visitor hovers over any card or button, THE Portfolio_Site SHALL apply a visible hover effect such as a glow, border highlight, or scale transform.
6. THE Portfolio_Site SHALL be fully responsive and render correctly on mobile (320px+) and desktop (1280px+) viewports.
7. THE Portfolio_Site SHALL include a subtle animated background — either a particle canvas or animated gradient mesh — in the Hero_Section.
8. THE Portfolio_Site SHALL include a cursor glow effect that follows the mouse pointer on desktop viewports.

---

### Requirement 3: Hero Section

**User Story:** As a visitor, I want an impactful hero section, so that I immediately understand who Rishi is and what he does.

#### Acceptance Criteria

1. THE Hero_Section SHALL display the full name "Rishi Rohan Sawant" with a fade-in animation on page load.
2. THE Hero_Section SHALL include a Typewriter component that cycles through: "AI Developer", "Full-Stack Engineer", "IoT Builder", "Entrepreneur" with a 2.5-second interval between each title.
3. THE Hero_Section SHALL display the bio: "CS undergrad who ships real products — from AI tools to IoT systems."
4. THE Hero_Section SHALL include a "View My Work" CTA button that smoothly scrolls to the Projects section when clicked.
5. THE Hero_Section SHALL include a "Download Resume" CTA button.
6. THE Hero_Section SHALL include subtle floating shapes or animated blobs in the background.

---

### Requirement 4: About Section

**User Story:** As a visitor, I want to learn about Rishi's background and key stats, so that I can quickly assess his profile.

#### Acceptance Criteria

1. THE About_Section SHALL include a short paragraph describing Rishi's background and focus areas.
2. THE About_Section SHALL display four stat Glassmorphism_Cards: "10+ Projects Built", "2x Avishkar District Finalist", "Live Clients Served", and "Started Age 19".
3. THE About_Section SHALL display profile details: location "Mumbai (Powai)", DOB "19 March 2005", degree "BSc Computer Science", and CGPA "8.05".
4. WHEN the About_Section enters the viewport, THE Scroll_Reveal SHALL animate the stat cards sliding up into view.

---

### Requirement 5: Skills Section

**User Story:** As a visitor, I want to see Rishi's skills grouped by category, so that I can quickly identify his technical strengths.

#### Acceptance Criteria

1. THE Skills_Section SHALL group Skill_Pills into six categories: "AI & Automation", "Full-Stack", "DevOps & Cloud", "APIs & Tools", "IoT & Hardware", and "Languages".
2. THE Skills_Section SHALL display each Skill_Pill with an emoji or simple SVG icon alongside the skill name.
3. THE Skills_Section SHALL include the following skills per category:
   - AI & Automation: OpenAI, Prompt Engineering, NLP, AI Vision, Voice AI
   - Full-Stack: React, Next.js, Node.js, Express, MongoDB, Supabase
   - DevOps & Cloud: GitHub CI/CD, Netlify, Vercel, Docker
   - APIs & Tools: Gmail API, Twilio, Postman, BullMQ, Redis
   - IoT & Hardware: Arduino, ESP32, RFID, GPS, GSM, Servo Motors
   - Languages: JavaScript, Python, HTML, CSS, Embedded C
4. WHEN the Skills_Section enters the viewport, THE Scroll_Reveal SHALL animate Skill_Pills popping in with a staggered delay per pill.

---

### Requirement 6: Projects Section

**User Story:** As a visitor, I want to browse Rishi's projects in a visual grid, so that I can evaluate the depth and variety of his work.

#### Acceptance Criteria

1. THE Projects_Section SHALL display project Glassmorphism_Cards in a responsive grid of 2–3 columns on desktop and 1 column on mobile.
2. THE Projects_Section SHALL include all seven projects: ISRO AI Research Chatbot, AI Cold Email Automation Bot, Sellectz, Business Management Tool, JAR Mark 0 + Anti-Sleep Glasses, RFID Attendance System, and AI Influencer.
3. EACH project card SHALL display: an emoji icon, project title, domain tag, one-line description, and tech stack tags.
4. THE Projects_Section SHALL display a LIVE_Badge on: Sellectz and Business Management Tool.
5. THE Projects_Section SHALL display a WIP_Badge on: AI Influencer.
6. THE LIVE_Badge SHALL pulse with a green glow animation using CSS keyframes.
7. WHEN a project card enters the viewport, THE Scroll_Reveal SHALL animate the card sliding up into view.

---

### Requirement 7: Experience & Achievements Section

**User Story:** As a visitor, I want to see Rishi's experience and achievements in a timeline, so that I can understand his professional journey.

#### Acceptance Criteria

1. THE Experience_Section SHALL render a vertical Timeline with a center or left-aligned line and dot markers.
2. THE Experience_Section SHALL include the following entries in order:
   - Freelance Full-Stack Developer (2023–Present)
   - Avishkar Research Festival — District Level Finalist × 2 (Mumbai University)
   - Startup Pitching Competition Finalist — ₹10,000 prize pool
   - ISRO Hackathon Participant
   - Arosal — B2B Entrepreneur
3. WHEN Timeline entries enter the viewport, THE Scroll_Reveal SHALL animate alternating entries sliding in from the left and right.

---

### Requirement 8: Education Section

**User Story:** As a visitor, I want to see Rishi's educational background, so that I can verify his academic credentials.

#### Acceptance Criteria

1. THE Education_Section SHALL display a Glassmorphism_Card for: "B.Sc Computer Science — V.K. Krishna Menon College, Mumbai University — CGPA 8.05 (2023–2026)".
2. THE Education_Section SHALL display a Glassmorphism_Card for the certification: "AI — I.T. Daksh 2025".
3. WHEN Education_Section cards enter the viewport, THE Scroll_Reveal SHALL animate them sliding up into view.

---

### Requirement 9: Contact Section

**User Story:** As a visitor, I want to find Rishi's contact details and send him a message, so that I can reach out for opportunities.

#### Acceptance Criteria

1. THE Contact_Section SHALL display the email address: rishi.sawant2005@gmail.com.
2. THE Contact_Section SHALL display the phone number: +91 86938 52451.
3. THE Contact_Section SHALL display a GitHub link to: github.com/unknowncoder84.
4. THE Contact_Section SHALL display a LinkedIn link labeled "Rishi Sawant".
5. THE Contact_Section SHALL include a contact form with fields: Name, Email, and Message, styled as a Glassmorphism_Card.
6. WHEN a visitor hovers over a social icon, THE Portfolio_Site SHALL apply a glow hover effect on the icon.

---

### Requirement 10: Footer

**User Story:** As a visitor, I want a clean footer with attribution and quick links, so that I can navigate from the bottom of the page.

#### Acceptance Criteria

1. THE Footer SHALL display the text: "Built by Rishi Rohan Sawant · 2025".
2. THE Footer SHALL include small navigation links to the main sections of the page.

---

### Requirement 11: Performance and Accessibility

**User Story:** As a visitor, I want the site to load fast and be accessible, so that I have a good experience regardless of device or ability.

#### Acceptance Criteria

1. THE Portfolio_Site SHALL use only HTML, CSS, and vanilla JavaScript — no external JavaScript frameworks or UI libraries.
2. THE Portfolio_Site SHALL use the Intersection Observer API for all Scroll_Reveal animations without relying on external animation libraries.
3. THE Portfolio_Site SHALL include `alt` attributes on all images and `aria-label` attributes on icon-only buttons.
4. THE Portfolio_Site SHALL be delivered as a single HTML file with embedded or linked CSS and JS.
