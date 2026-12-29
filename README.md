# CodeAlpha_Portfolio

**Task 3 — Portfolio Site** for the CodeAlpha Frontend Development Internship.

- **Intern:** Sreejith S
- **Student ID:** CA/DF1/554222
- **Domain:** Frontend Development
- **Batch:** 15 December 2026 – 15 January 2027

## About the site

My personal portfolio: a B.Sc. Computer Science and Technology student at Madha Arts and Science College, Chennai (2025–2028), Placement Cell Secretary, targeting entry-level Web Developer / UI/UX roles.

## Sections

- **Hero** — who I am, what I do, and quick facts (degree, graduation, role, focus, brand)
- **About** — my background and how I work
- **Skills** — Development (HTML, CSS, JavaScript, Responsive Design), UI/UX (UI Design, Wireframing, Figma, Adobe XD), Tools (Git, GitHub, VS Code)
- **Projects** — CodeQor, Madha Attendance, Student Attendance Check, LegalEase, EventMediaHub, Personal Portfolio Website
- **Contact** — email, GitHub and LinkedIn cards that open the real profiles (no fake form)

## Features

- Clean, responsive layout that works from a 360px phone to desktop
- Sticky header with a working mobile menu (open/close, Escape to close, closes on outside tap)
- Smooth scrolling with the current section highlighted in the navigation
- Scroll-reveal animations and hover effects on cards
- Back-to-top button
- Accessible: semantic landmarks, visible focus states, 44px+ touch targets, reduced-motion support, and content that stays visible even if JavaScript is off

## Tech used

Plain HTML, CSS and JavaScript — no frameworks, no build step. Works offline too — the web fonts simply fall back to Georgia/system fonts.

## How to run

Open `index.html` in any browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | All sections and content |
| `style.css` | Layout, colours, responsive rules, animations |
| `script.js` | Mobile nav, scroll reveal, active-section highlight, back-to-top |

## Design

Warm Editorial style: cream `#FAF6ED` ground, sand `#EDE3D0` surfaces, deep forest green `#1C3A2E` primary, terracotta `#C96F4A` accent (darkened `#A84E2B` for small text and filled buttons, for WCAG AA contrast), ink `#22201C` text. Fraunces serif display headings with an italic terracotta accent, Inter for body text — both from Google Fonts, with Georgia/system fallbacks so the page still looks right offline. Flat design: 1px borders, pill buttons, no gradients or glow.

## What I learned

Structuring a one-page site with semantic sections; making a mobile menu that behaves properly (focus, Escape, outside tap); and using IntersectionObserver for scroll animations and nav highlighting without a library.
