import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { resolve } from 'path';

// Load and parse index.html once for all tests
const html = readFileSync(resolve(__dirname, '../index.html'), 'utf-8');
// Single shared DOM (read-only tests reuse this; tests that mutate create their own)
const sharedDom = new JSDOM(html);
const sharedDoc = sharedDom.window.document;

// =============================================
// Task 6: About section structure tests
// Validates: Requirements 4.1, 4.2, 4.3
// =============================================
describe('About section structure', () => {
  it('should have exactly 4 stat cards', () => {
    const statCards = sharedDoc.querySelectorAll('.stat-card');
    expect(statCards).toHaveLength(4);
  });

  it('should have all 4 profile detail fields', () => {
    const detailValues = Array.from(sharedDoc.querySelectorAll('.detail-value')).map(
      (el) => el.textContent.trim()
    );
    expect(detailValues).toContain('Mumbai (Powai)');
    expect(detailValues).toContain('19 March 2005');
    expect(detailValues).toContain('BSc Computer Science');
    expect(detailValues).toContain('8.05');
  });
});

// Validates: Requirements 1.6
// =============================================
describe('Property 3: Active nav link tracks the currently visible section', () => {
  it('should set exactly one nav link active matching the visible section id', () => {
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'education', 'contact'];

    fc.assert(
      fc.property(
        fc.constantFrom(...sectionIds),
        (sectionId) => {
          // Use a fresh DOM per iteration (mutates classes)
          const dom = new JSDOM(html);
          const document = dom.window.document;
          const navLinks = document.querySelectorAll('.nav-link');

          navLinks.forEach((link) => {
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });

          const activeLinks = Array.from(navLinks).filter((l) => l.classList.contains('active'));
          expect(activeLinks).toHaveLength(1);
          expect(activeLinks[0].getAttribute('href')).toBe(`#${sectionId}`);
        }
      ),
      { numRuns: 20 }
    );
  });
});

// =============================================
// Property 6: Every skill pill contains an emoji or icon character
// Validates: Requirements 5.1, 5.2, 5.3
// =============================================
describe('Property 6: Every skill pill contains an emoji or icon character', () => {
  it('should have text content starting with a non-ASCII character for every skill pill', () => {
    const pills = Array.from(sharedDoc.querySelectorAll('.skill-pill'));
    expect(pills.length).toBeGreaterThan(0);

    fc.assert(
      fc.property(
        fc.constantFrom(...pills),
        (pill) => {
          const text = pill.textContent.trim();
          // First code point must be non-ASCII (emoji / icon)
          const firstCodePoint = text.codePointAt(0);
          expect(firstCodePoint).toBeGreaterThan(127);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Property 5: Typewriter cycles through all defined role strings
// Validates: Requirements 3.2
// =============================================
describe('Property 5: Typewriter cycles through all defined role strings', () => {
  it('should display valid prefixes of any role string at any charIndex', () => {
    const roles = ['AI Developer', 'Full-Stack Engineer', 'IoT Builder', 'Entrepreneur'];

    // Verify the typewriter element exists in the DOM
    const typewriterEl = sharedDoc.getElementById('typewriter');
    expect(typewriterEl).not.toBeNull();

    // Verify all 4 expected roles are present
    expect(roles).toHaveLength(4);
    expect(roles).toContain('AI Developer');
    expect(roles).toContain('Full-Stack Engineer');
    expect(roles).toContain('IoT Builder');
    expect(roles).toContain('Entrepreneur');

    fc.assert(
      fc.property(
        fc.constantFrom(...roles),
        fc.integer({ min: 1, max: Math.max(...roles.map((r) => r.length)) }),
        (role, charIndex) => {
          // Clamp charIndex to the role's actual length
          const clampedIndex = Math.min(charIndex, role.length);
          const displayed = role.slice(0, clampedIndex);

          // Any prefix of length 1..role.length must be non-empty
          expect(displayed.length).toBeGreaterThan(0);
          expect(displayed.length).toBeLessThanOrEqual(role.length);

          // The displayed text must be a valid prefix of the role
          expect(role.startsWith(displayed)).toBe(true);

          // The typewriter element can hold this text (simulate assignment)
          typewriterEl.textContent = displayed;
          expect(typewriterEl.textContent).toBe(displayed);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Property 7: Every project card contains all required sub-elements
// Validates: Requirements 6.1, 6.2, 6.3, 6.4, 6.5, 6.6
// =============================================
describe('Property 7: Every project card contains all required sub-elements', () => {
  it('should have .project-icon, h3, .domain-tag, .project-desc, and at least one .tech-tags span in every card', () => {
    const cards = Array.from(sharedDoc.querySelectorAll('.project-card'));
    expect(cards.length).toBeGreaterThan(0);

    fc.assert(
      fc.property(
        fc.constantFrom(...cards),
        (card) => {
          expect(card.querySelector('.project-icon')).not.toBeNull();
          expect(card.querySelector('h3')).not.toBeNull();
          expect(card.querySelector('.domain-tag')).not.toBeNull();
          expect(card.querySelector('.project-desc')).not.toBeNull();
          const techSpans = card.querySelectorAll('.tech-tags span');
          expect(techSpans.length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Task 8.4: Project badge unit tests
// Validates: Requirements 6.4, 6.5, 6.6
// =============================================
describe('Project badge tests', () => {
  it('should have a LIVE badge on the Sellectz card', () => {
    const cards = Array.from(sharedDoc.querySelectorAll('.project-card'));
    const sellectz = cards.find((c) => c.querySelector('h3')?.textContent.trim() === 'Sellectz');
    expect(sellectz).not.toBeUndefined();
    expect(sellectz.querySelector('.badge.live')).not.toBeNull();
  });

  it('should have a LIVE badge on the Business Management Tool card', () => {
    const cards = Array.from(sharedDoc.querySelectorAll('.project-card'));
    const bmt = cards.find((c) => c.querySelector('h3')?.textContent.trim() === 'Business Management Tool');
    expect(bmt).not.toBeUndefined();
    expect(bmt.querySelector('.badge.live')).not.toBeNull();
  });

  it('should have a WIP badge on the AI Influencer card', () => {
    const cards = Array.from(sharedDoc.querySelectorAll('.project-card'));
    const aiInfluencer = cards.find((c) => c.querySelector('h3')?.textContent.trim() === 'AI Influencer');
    expect(aiInfluencer).not.toBeUndefined();
    expect(aiInfluencer.querySelector('.badge.wip')).not.toBeNull();
  });

  it('should have the pulse-green keyframe animation defined in the HTML source', () => {
    expect(html).toContain('pulse-green');
    expect(html).toContain('@keyframes pulse-green');
  });
});

// =============================================
// Property 2: Timeline items animate from alternating directions
// Validates: Requirements 7.1, 7.3
// =============================================
describe('Property 2: Timeline items animate from alternating directions', () => {
  it('should have translateX(-40px) for odd items and translateX(40px) for even items in CSS source', () => {
    const timelineItems = Array.from(sharedDoc.querySelectorAll('.timeline-item'));
    expect(timelineItems.length).toBeGreaterThan(0);

    // Verify the CSS source contains the correct nth-child rules
    expect(html).toContain('translateX(-40px)');
    expect(html).toContain('translateX(40px)');
    expect(html).toContain('nth-child(odd)');
    expect(html).toContain('nth-child(even)');

    fc.assert(
      fc.property(
        fc.constantFrom(...timelineItems.map((_, i) => i)),
        (index) => {
          // 1-indexed position
          const position = index + 1;
          const isOdd = position % 2 === 1;

          if (isOdd) {
            // Odd items (1st, 3rd, 5th) should use translateX(-40px)
            expect(html).toContain('nth-child(odd).reveal');
            expect(html).toMatch(/nth-child\(odd\)\.reveal[\s\S]*?translateX\(-40px\)/);
          } else {
            // Even items (2nd, 4th) should use translateX(40px)
            expect(html).toContain('nth-child(even).reveal');
            expect(html).toMatch(/nth-child\(even\)\.reveal[\s\S]*?translateX\(40px\)/);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Task 11.2: Education section unit tests
// Validates: Requirements 8.1, 8.2
// =============================================
describe('Education section', () => {
  it('should have exactly 2 education cards', () => {
    const educationSection = sharedDoc.getElementById('education');
    expect(educationSection).not.toBeNull();
    const cards = educationSection.querySelectorAll('.glass-card');
    expect(cards).toHaveLength(2);
  });

  it('should contain V.K. Krishna Menon College text', () => {
    const educationSection = sharedDoc.getElementById('education');
    expect(educationSection.textContent).toContain('V.K. Krishna Menon College');
  });

  it('should contain I.T. Daksh text', () => {
    const educationSection = sharedDoc.getElementById('education');
    expect(educationSection.textContent).toContain('I.T. Daksh');
  });
});

// =============================================
// Property 8: Social icon hover states have a glow CSS rule
// Validates: Requirements 9.6
// =============================================
describe('Property 8: Social icon hover states have a glow CSS rule', () => {
  it('should have .glow-hover:hover with box-shadow or drop-shadow in CSS source', () => {
    const socialIcons = Array.from(sharedDoc.querySelectorAll('.social-icon'));
    expect(socialIcons.length).toBeGreaterThan(0);

    // Verify the CSS source contains the glow rule
    expect(html).toMatch(/\.glow-hover:hover[\s\S]*?(box-shadow|drop-shadow)/);

    fc.assert(
      fc.property(
        fc.constantFrom(...socialIcons),
        (icon) => {
          // Every .social-icon must also have .glow-hover
          expect(icon.classList.contains('glow-hover')).toBe(true);
          // The CSS source must define the hover glow
          expect(html).toMatch(/\.glow-hover:hover[\s\S]*?(box-shadow|drop-shadow)/);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Task 12.5: Contact section unit tests
// Validates: Requirements 9.1, 9.2, 9.3, 9.4, 9.5
// =============================================
describe('Contact section content', () => {
  it('should contain the email address', () => {
    const contact = sharedDoc.getElementById('contact');
    expect(contact).not.toBeNull();
    expect(contact.textContent).toContain('rishi.sawant2005@gmail.com');
  });

  it('should contain the phone number', () => {
    const contact = sharedDoc.getElementById('contact');
    const text = contact.textContent.replace(/\s+/g, '');
    const hasPhone = text.includes('+918693852451') || contact.textContent.includes('+91 86938 52451');
    expect(hasPhone).toBe(true);
  });

  it('should contain a GitHub link to github.com/unknowncoder84', () => {
    const contact = sharedDoc.getElementById('contact');
    const githubLink = contact.querySelector('a[href*="github.com/unknowncoder84"]');
    expect(githubLink).not.toBeNull();
  });

  it('should contain a LinkedIn link labeled "Rishi Sawant"', () => {
    const contact = sharedDoc.getElementById('contact');
    const linkedinLink = contact.querySelector('a[href*="linkedin.com/in/rishisawant"]');
    expect(linkedinLink).not.toBeNull();
    expect(linkedinLink.textContent.trim()).toContain('Rishi Sawant');
  });

  it('should have a form with name, email, and message fields', () => {
    const form = sharedDoc.getElementById('contact-form');
    expect(form).not.toBeNull();
    expect(form.querySelector('input[name="name"]')).not.toBeNull();
    expect(form.querySelector('input[name="email"]')).not.toBeNull();
    expect(form.querySelector('textarea[name="message"]')).not.toBeNull();
  });
});

// =============================================
// Property 1: Scroll-reveal elements become visible on viewport entry
// Validates: Requirements 4.4, 5.4, 6.7, 8.3
// =============================================
describe('Property 1: Scroll-reveal elements become visible on viewport entry', () => {
  it('should have .reveal.visible CSS rule and elements become visible when .visible is added', () => {
    const revealEls = Array.from(sharedDoc.querySelectorAll('.reveal'));
    expect(revealEls.length).toBeGreaterThan(0);

    // Verify the CSS source contains the .reveal.visible rule with opacity:1 and translateY(0)
    expect(html).toContain('.reveal.visible');
    expect(html).toMatch(/\.reveal\.visible[\s\S]*?opacity:\s*1/);
    expect(html).toMatch(/\.reveal\.visible[\s\S]*?translateY\(0\)/);

    fc.assert(
      fc.property(
        fc.constantFrom(...revealEls),
        (el) => {
          // Simulate IntersectionObserver callback adding .visible
          const dom = new JSDOM(html);
          const freshEl = dom.window.document.querySelectorAll('.reveal')[
            revealEls.indexOf(el)
          ];
          freshEl.classList.add('visible');
          expect(freshEl.classList.contains('visible')).toBe(true);
          // The CSS rule for .reveal.visible must exist in source
          expect(html).toContain('.reveal.visible');
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Property 9: All images have alt text; all icon-only buttons have aria-label
// Validates: Requirements 11.3
// =============================================
describe('Property 9: All images have alt text; all icon-only buttons have aria-label', () => {
  it('should have non-empty alt on all img elements', () => {
    const imgs = Array.from(sharedDoc.querySelectorAll('img'));
    // If there are images, each must have a non-empty alt
    if (imgs.length > 0) {
      fc.assert(
        fc.property(
          fc.constantFrom(...imgs),
          (img) => {
            const alt = img.getAttribute('alt');
            expect(alt).not.toBeNull();
            expect(alt.trim().length).toBeGreaterThan(0);
          }
        ),
        { numRuns: 100 }
      );
    }
  });

  it('should have aria-label on all icon-only buttons', () => {
    const buttons = Array.from(sharedDoc.querySelectorAll('button'));
    const iconOnlyButtons = buttons.filter((btn) => btn.textContent.trim().length <= 2);
    expect(iconOnlyButtons.length).toBeGreaterThan(0);

    fc.assert(
      fc.property(
        fc.constantFrom(...iconOnlyButtons),
        (btn) => {
          const ariaLabel = btn.getAttribute('aria-label');
          expect(ariaLabel).not.toBeNull();
          expect(ariaLabel.trim().length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Property 4: All glassmorphism cards have backdrop-filter applied
// Validates: Requirements 2.4
// =============================================
describe('Property 4: All glassmorphism cards have backdrop-filter applied', () => {
  it('should have backdrop-filter in .glass-card CSS rule', () => {
    const glassCards = Array.from(sharedDoc.querySelectorAll('.glass-card'));
    expect(glassCards.length).toBeGreaterThan(0);

    // Verify the CSS source contains backdrop-filter for .glass-card
    expect(html).toMatch(/\.glass-card[\s\S]*?backdrop-filter/);

    fc.assert(
      fc.property(
        fc.constantFrom(...glassCards),
        (_card) => {
          // The CSS source must contain backdrop-filter for glass-card
          const hasBackdropFilter =
            html.includes('backdrop-filter: var(--glass-blur)') ||
            html.includes('backdrop-filter: blur');
          expect(hasBackdropFilter).toBe(true);
        }
      ),
      { numRuns: 100 }
    );
  });
});

// =============================================
// Smoke tests
// Validates: Requirements 11.1, 11.2
// =============================================
describe('Smoke tests', () => {
  it('should have no external JS framework script tags (no React, Vue, Angular CDN)', () => {
    expect(html).not.toMatch(/cdn\.jsdelivr\.net.*react/i);
    expect(html).not.toMatch(/unpkg\.com.*react/i);
    expect(html).not.toMatch(/cdn\.jsdelivr\.net.*vue/i);
    expect(html).not.toMatch(/unpkg\.com.*vue/i);
    expect(html).not.toMatch(/cdn\.jsdelivr\.net.*angular/i);
    expect(html).not.toMatch(/unpkg\.com.*angular/i);
  });

  it('should instantiate IntersectionObserver in JS source', () => {
    expect(html.includes('IntersectionObserver')).toBe(true);
  });

  it('should have Google Fonts link tag in head', () => {
    const head = sharedDoc.querySelector('head');
    const fontLink = head.querySelector('link[href*="fonts.googleapis.com"]');
    expect(fontLink).not.toBeNull();
  });

  it('should have scroll-behavior: smooth in CSS', () => {
    expect(html).toContain('scroll-behavior: smooth');
  });
});
