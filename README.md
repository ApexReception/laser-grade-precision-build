**Before the real domain goes on:** delete the `robots` noindex line in `src/routes/__root.tsx` and deploy, or Google will never list the site. It is only there while the site is a preview at laser-grade.veskodev.workers.dev.

# Laser Grade Precision

Build a premium, single-brand marketing website for Laser Grade, a grading, excavation, and sitework contractor based in Albion, NY. The business currently runs entirely on word of mouth — this site needs to be the first digital asset that makes them look like the most professional operation in the region while still feeling like a real, hands-in-the-dirt construction company.

Brand & Visual Direction
Color palette pulled from their business card: earthy dirt/sand tones (warm tans, browns like 
#B08D57, 
#8A6D3B, 
#5C4A2E) as the atmospheric base, deep charcoal/near-black (
#1A1A1A) for text and structure, off-white for contrast, and a single red accent (
#C0392B) used sparingly — thin accent lines, hover states, and CTA highlights. The red mirrors the thin red rule through their logo.
Typography: a bold, condensed, industrial display font for headings (something like Bebas Neue, Oswald, or Archivo Black — tall, confident, all-caps for the logo treatment "LASER GRADE" with a thin red horizontal line running through or under it, matching the card). Clean modern sans-serif (Inter or similar) for body text.
Overall feel: modern tech-forward precision meets heavy equipment. Think "laser" — clean lines, sharp edges, precise grid alignment — layered over textured, earthy backgrounds. Subtle dirt/topographic texture overlays on section backgrounds are welcome, but keep text areas high-contrast and readable.
Equipment imagery style: white compact excavators and skid steers (Bobcat-style) on dirt sites, matching the card. Use tasteful placeholder images for now.
Site Structure (single-page with smooth-scroll nav, plus a couple of subpages)

1. Hero

Full-viewport hero with a dark gradient over a placeholder jobsite image or subtle looping texture.
Headline: "Precision Grading, Excavation & Sitework" (or similar — laser/precision wordplay encouraged, nothing cheesy).
Subline: "Serving Albion & Western New York — specializing in new water line installation."
Two CTAs: primary "Call Now — (585) 402-2263" (tel: link, red accent) and secondary "Get a Free Estimate" (scrolls to contact form).
A thin animated red laser-line element that draws across the hero on load — this is the signature brand animation. Keep it fast and subtle.

2. Services

Card grid for: New Water Line Installation (flagship — visually emphasized/larger card), Excavation, Grading & Sitework, Plumbing, Water Meters, Inspections, Restorations.
Each card: icon, short 1–2 sentence description, subtle hover lift with red underline accent animation.

3. Why Laser Grade

3–4 trust points: precision equipment, licensed & insured, local & owner-operated, clean restorations (they leave sites better than they found them).
Optional animated stat counters (years of experience, projects completed — use placeholder numbers clearly marked as PLACEHOLDER so the owner can supply real ones).

4. Our Work (gallery)

Responsive masonry or grid gallery of 8–12 image placeholders labeled "Project Photo Coming Soon" with the dirt-texture background, structured so real before/after job photos drop in later without redesign. Include an optional before/after slider component on 2 of the slots.

5. Service Area

Short section: based in Albion, NY, serving Orleans County and the greater Rochester / Western NY region. Simple stylized map graphic or list of towns (placeholder list).

6. Testimonials

Carousel with 3 placeholder testimonials (clearly marked PLACEHOLDER). Word-of-mouth is their whole business — this section will eventually be their strongest asset.

7. Contact / Free Estimate

Prominent section: Jason Pilon, phone (585) 402-2263 as a large tap-to-call button, email LaserGradeCo@gmail.com, address 12007 West County House Rd, Albion, NY 14411.
Simple estimate request form: name, phone, email, project type (dropdown of services), brief description. On submit, show a success state (no backend needed yet).

8. Footer

Logo, nav links, contact info, service list, © Laser Grade.
Animations — keep them disciplined
Scroll-triggered fade/slide-up reveals on sections (staggered, 300–500ms, ease-out).
The red laser-line draw effect on the hero and as section-divider accents.
Hover micro-interactions on cards and buttons.
Subtle parallax on hero background only.
No heavy 3D, no spinning elements, no long intro animations, nothing that delays content. This is a contractor site — fast and confident, not a portfolio experiment. Respect prefers-reduced-motion.
Technical Requirements
Fully responsive, mobile-first — most customers will find this on a phone. The call button must be one thumb-tap away at all times (consider a sticky mobile call bar at the bottom).
Fast load: optimized images, no bloated libraries.
Basic local SEO: proper title/meta ("Excavation & Grading Contractor in Albion, NY | Laser Grade"), semantic headings, LocalBusiness schema markup with the NAP info above.
Accessible contrast ratios despite the earthy palette.

Make it feel like the most trustworthy, most precise contractor in Western New York built this site — clean tech polish on top, real dirt underneath.
i also attached images of preexisting business cards for reference.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0678fac7-a253-4194-9bab-16161a4ccc9d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
