# Personal Portfolio — Frontend Inspiration & Implementation Brief

**Prepared for:** Tanish Yadav  
**Research date:** 23 December 2026 (IST)  
**Purpose:** A reference specification for designing a distinctive, recruiter-friendly software engineering portfolio covering full-stack development, AI engineering, and technical experiments.

## 1. Executive direction

Build an **editorial engineering portfolio with a playful, interactive layer**. It should communicate your identity, show real work, and make contact effortless before inviting visitors into optional experiments.

The strongest combination is:

- **Sumit:** polished inline technical badges and consistently art-directed project previews.
- **Amrit:** restrained dark editorial layout, persistent floating navigation, and a live personality detail.
- **Aditya:** memorable personal hero, atmospheric background, and asymmetric interactive bento grid.
- **Rinkit:** architectural layout guides, a functional command palette, and subtle playful identity.
- **Abhinav:** compact GitHub activity visualization, project evidence cards, and an optional experimental corner.
- **Manish:** an illustrated narrative hero, sophisticated editorial art direction, and a functional screenshot gallery.

Do not turn the homepage into a collection of unrelated tricks. Choose one signature visual, one navigation model, and one consistent project-card family.

### Research method and evidence

All six homepages were inspected in a live desktop browser (approximately 1,350 × 925 viewport). I reviewed the rendered hero, typography, backgrounds, imagery, and representative sections below the fold; I also opened Rinkit's search palette, Aditya's contact options, Manish's project image gallery, and Abhinav's developer-corner route. I observed Amrit's changing counter and fixed dock. Public page extracts were used to corroborate content and links. The live pages sometimes differed from indexed extracts, so the live rendering is the primary visual reference.

**Scope limitation:** This is a design and interaction audit, not a source-code audit, exhaustive mobile-device test, or performance benchmark. Exact color values, sizes, easing curves, and library choices below are proposed implementation specifications, not claims about the original source code. Animation sequences not explicitly observed are recommended adaptations. Do not reuse other creators' personal images, proprietary assets, exact layouts, copy, or branding.

---

## 2. The best three patterns from each website (18 total)

### 2.1 Sumit Kesarwani — [sumitx.me](https://www.sumitx.me/)

**Visual identity:** clean white canvas, centered narrow page (visually about 700 px), restrained grayscale typography, rounded controls, tiny colorful details and strong whitespace. The current live homepage features an illustrated avatar, a sticky-looking top navigation, separate social icons, expandable experience and open-source rows, project cards and coding activity.

#### S01 — Inline technology badges integrated into the hero paragraph

**Observed:** The opening bio contains small inline chips for individual technologies, with a colored brand icon, bold dark name, pale fill, faint dashed border and soft corners. The chips sit inside ordinary running text instead of a separate generic logo wall. The hero itself uses a circular illustrated portrait and a bold heading whose role description is muted gray.

**Why it works:** Readers scan the technical stack without leaving the introduction. The icons bring color to an otherwise neutral page, and the text remains useful even without the icons.

**Adaptation for Tanish:**
- Use a real portrait or an original avatar with a neutral blue/slate backing. Avoid recreating the reference avatar.
- Introduce 3–5 core technologies that your actual projects demonstrate: for example, React, TypeScript, Python, PostgreSQL or Spring Boot as appropriate.
- Use small inline labels for the most relevant skills only; keep remaining skills in a categorized section.
- Use a primary CTA for work and secondary CTA for resume, with contact nearby.

**Implementation:** `TechBadge` inline-flex component with icon and accessible label; 12–13 px text, 5 px vertical / 8 px horizontal padding, 6 px radius. Baseline alignment and nonbreaking labels on narrow screens. Hover: border/text accent transition over 150 ms, no distracting bounce. Use licensed brand icons where applicable.

**Priority:** P0 · low complexity.

#### S02 — Gradient-backed, angled screenshots inside a disciplined project grid

**Observed:** The featured project section presents a two-column card grid. Each card has a bright pink-to-purple background and a tilted application screenshot cropped into the rounded top of the frame. The content below separates title, summary, technology icons, status indicator and detail link. Different products share the same thumbnail template.

**Why it works:** The visual treatment makes unrelated products feel like a cohesive portfolio. Real screenshots establish stronger credibility than generic illustrations. Consistent card metadata supports quick comparison.

**Adaptation for Tanish:**
- Produce a unified set of 16:9 covers from your own real application screenshots, using subdued teal, blue or warm paper gradient palettes appropriate to each project.
- Use a subtle 2–4° rotation on a single screenshot, or a straight frame for dense technical interfaces. Absolutely no distortion of code or charts.
- Keep the project name, one-line problem/solution, actual technologies and Demo / Source / Case study actions visible.

**Implementation:** `ProjectPreview` with fixed aspect ratio and overflow hidden; CSS gradient layer, actual screenshot image, thin screenshot frame and soft shadow. Use `object-fit: cover` for the composition and original uncropped screenshots in the gallery. On pointer hover: image scale 1.025 over 240 ms, underline the action. Keep card contents static to avoid layout shifts.

**Priority:** P0 · medium complexity (image preparation).

#### S03 — Collapsible proof cards for experience and contributions

**Observed:** Experience cards are full-width outlined rounded rows, with logo, role, dates and chevron; open-source items are also compact expandable rows displaying repository, pull-request identity and merge status. The home page additionally contains a year-selectable activity chart and competitive-programming metrics.

**Why it works:** It prioritizes short, scan-friendly evidence without burying details. Expansion can reveal scope, technology and outcomes in context instead of forcing visitors to another page.

**Adaptation for Tanish:** Build a small evidence section for verified internships, meaningful open-source changes, projects, competitions or DSA achievements. Never invent roles or metrics; if no work experience is available, show shipped project evidence and education instead.

**Implementation:** `EvidenceAccordion` using a semantic button and associated panel; expose `aria-expanded`, update chevron orientation, animate opacity and height over ~200 ms, and preserve keyboard focus. For long write-ups, link to the actual source/case study. Keep rows readable even if all panels are closed.

**Priority:** P1 · medium complexity.

**Reference takeaway:** Sumit is particularly useful for high-information, recruiter-readable project UI. Borrow the visual consistency, not the exact hero or gradient color scheme.

---

### 2.2 Amrit Rai — [amritwt.me](https://amritwt.me/)

**Visual identity:** almost-black background, white headings, gray secondary text, centered ~620 px content column, generous vertical section gaps and colorful circular company marks. No visual clutter across the main content.

#### A01 — Restrained, dark editorial layout with logo-led experience rows

**Observed:** The hero introduces the creator with a large white heading, short subtitle and circular monochrome artwork on the right. Experience is a clean borderless vertical list: circular organization logos, company and role at left, dates aligned at right. The work rows and sparse palette dominate the composition.

**Why it works:** The reduced visual noise makes accomplishments the design. Hierarchy and alignment replace heavy panels. Color is reserved for meaningful images and links.

**Adaptation for Tanish:** Use a dark graphite theme option with a narrow reading width for biography, writing and experience. Prefer relevant organization marks or your own project marks; use verified titles and dates.

**Implementation:** `TimelineRow` with 44–48 px icon, title/subtitle, dates in a muted secondary column; at mobile width, move date below the role. Set section spacing to 48–64 px, type scale around 16/24 px body and 24 px headings. Use a contrasting focus ring rather than heavy borders. Hover can show a small direction arrow.

**Priority:** P0 · low complexity.

#### A02 — Persistent floating navigation dock

**Observed:** A fixed bottom-centered rounded dark translucent dock includes home, blog, GitHub, LinkedIn, X, email and theme icons. It stays visible during scrolling. Hovering an icon produces a rounded highlight.

**Why it works:** The dock makes navigation and social shortcuts reachable regardless of scroll position while leaving more room for the content. It feels like an intentional tool rather than a generic navbar.

**Adaptation for Tanish:** Add a compact floating utility dock only if the main navigation remains simple. Recommended items: Home, Work, Writing, GitHub, email and theme. On mobile, show Home, Projects, Contact and More. Do not duplicate every link in both docks and headers.

**Implementation:** fixed positioning with `bottom: max(16px, env(safe-area-inset-bottom))`, centered via translateX, 44 px minimum target sizes, grouped separators, translucent background and small blur. On hover/focus, highlight and show an accessible tooltip; optional isolated scale 1.06. Reserve bottom page padding so the dock never covers contact content. Do not depend on tooltip-only navigation.

**Priority:** P1 · medium complexity.

#### A03 — Live personality counter and distinctive compact hero artwork

**Observed:** The age subtitle uses a fractional-year number that changes over time. The circular high-contrast artwork balances the large heading. The initial live accessibility snapshot showed low-opacity content, which became fully visible after loading, consistent with entrance transitions.

**Why it works:** A tiny living element creates an impression that the page is maintained and built by a curious developer. It is personal without hijacking the layout.

**Adaptation for Tanish:** Replace the personal age calculation with a purposeful live detail, such as time in IST, time since first public open-source release, or progress toward a self-declared learning milestone. Choose one, not several. Pair it with original artwork or your own photograph.

**Implementation:** `LiveSignal` small tabular-numeral text, client-only interval at a practical cadence, cleanup on unmount; if showing a clock use Intl.DateTimeFormat for the intended timezone. Render a static fallback before hydration. Avoid a high-frequency update that continually re-renders the page or announces to screen readers.

**Priority:** P2 · low complexity.

**Reference takeaway:** Best reference for knowing what to remove. It demonstrates that strong layout and typography do not require heavy animation.

---

### 2.3 Aditya Jha — [adityajha.site](https://www.adityajha.site/)

**Visual identity:** light cool-gray background with an understated lavender glow, fine diagonal-hatched side rails, centered oversized hero typography, top pill navigation, asymmetrical imagery and bento sections.

#### D01 — Circular progress ring around a portrait with a live countdown

**Observed:** The central portrait has concentric circular borders, an accent-colored progress arc and a small marker. Below the portrait are an age transition and live countdown, then the large centered introduction. A narrow top navigation with theme and social controls leaves the hero uncluttered.

**Why it works:** A functional visualization turns a standard avatar into a design signature. The imagery, number and heading form one clear vertical hierarchy.

**Adaptation for Tanish:** Design a ring around your own photo representing a meaningful current goal, such as a documented 30-day build sprint. Provide an actual completion value and label. If there is no genuine goal, use a static decorative ring instead of fabricated progress.

**Implementation:** `ProgressPortrait`: CSS conic-gradient or SVG circle for the ring (if implementing as a vector progress indicator), thin muted base track, 2–3 px active arc, small marker, centered photo with inner border. Animate from initial to current value once over 500–800 ms, with an accessible textual equivalent and reduced-motion mode. Ring should remain about 120–150 px, not dominate the screen.

**Priority:** P2 · medium complexity. Use instead of A03 if choosing a hero counter.

#### D02 — Layered screenshot/photo montage on a soft atmospheric canvas

**Observed:** The hero continues into a row of overlapping, slightly rotated cards containing personal imagery and product screenshots. The surrounding page uses a very light lavender haze and diagonal-patterned margins; the images introduce more saturated colors without a heavy background.

**Why it works:** The montage instantly combines person and work, and overlap adds spatial depth. The subtle backdrop supports—not competes with—the content.

**Adaptation for Tanish:** Use three originals: a photo from a development/hackathon context, your strongest product UI, and an architecture/technical visualization from another project. Create a different arrangement—e.g., staggered landscape and portrait tiles beside a left-aligned headline—rather than replicating the reference fan.

**Implementation:** a `HeroMontage` with a stable container, absolute layers or CSS grid overlaps; rotations between -4° and +4°, rounded corners, thin borders and low shadows. On capable pointer devices, modest fan-out or depth transform on hover. On mobile use two visible tiles or a static stack; avoid horizontal overflow. Background: one radial gradient and optional outer-edge repeating-line texture. Decorative images should not capture pointer events.

**Priority:** P1 · medium complexity.

#### D03 — Asymmetric bento grid with contextual previews and expanding contact card

**Observed:** Large uneven cards present about, social proof, toolbox icons and a calendar-like contact preview. The left and right columns have different card heights. The contact card was interactive: clicking it replaced the preview with two actions, email and booking a short call. Tool icons appear within nested soft-edged tiles.

**Why it works:** The grid provides variety while maintaining a shared surface style. The contact action changes from a visual invitation to a clear choice without opening a complex page.

**Adaptation for Tanish:** Use a 2×2 asymmetric grid after featured projects, with a short biography/portrait, a current focus card, an engineering-toolbox preview, and contact. Use meaningful verified stats only. No newsletter or follower metric unless genuinely useful.

**Implementation:** CSS grid with 5:7 or 6:6 column weighting and varied row spans; light/dark semantic surface tokens. `ContactCard` button toggles a compact panel containing mailto and an actual scheduling link if available; animate content opacity/height over 200 ms without layout jank, keep `aria-expanded` and explicit labels. Collapse to single column under ~640 px.

**Priority:** P1 · medium complexity.

**Reference takeaway:** Best for visual personality, background treatment and lively multi-card composition. Avoid oversized empty hero space or multiple competing live counters.

---

### 2.4 Rinkit Adhana — [rinkitadhana.com](https://rinkitadhana.com/)

**Visual identity:** narrow centered white page framed by lightly dashed horizontal and vertical construction lines, subtle dotted hero banner, grayscale utilities, muted project preview panels, and a small animated/pixel-art-style character that appears near the page edge. The current version also exposes search, sound, theme and a receipt-machine utility.

#### R01 — Blueprint-style background and layout guides

**Observed:** Pale dashed guide lines mark the central content edges, full-width section boundaries and project grid seams. The top banner contains a quiet field of tiny dots. A handwritten call-to-action annotation and arrow sit outside the profile column. This visually resembles a layout design canvas rather than a conventional container.

**Why it works:** The guides establish precise rhythm; they also create a recognizable visual identity using almost no color. The handwritten contrast makes the interface feel personal.

**Adaptation for Tanish:** Use a very faint dotted header region and short etched separators on a few key sections. Instead of repeating the exact guide pattern, create an original technical notebook motif with short grid intersections, dotted edge rails or subtle coordinate marks. Keep body text on a clean surface.

**Implementation:** `radial-gradient(circle, var(--grid-dot) 0.7px, transparent 1px)` at a 12–16 px repeat, fade with mask; line guides via pseudo-elements with low-opacity border or repeating linear gradient. Use responsive CSS to disable outside rails on small screens. Decorative layers must be non-interactive and not obscure content.

**Priority:** P1 · low complexity.

#### R02 — Command palette for fast, keyboard-first navigation

**Observed and tested:** The search button opens a centered modal over a dimmed page. It has a search field, grouped page and project results, highlighted selected row, project-type metadata, visible keyboard hints for previous/next/open/toggle and an Escape hint. The palette is genuinely functional, not decorative.

**Why it works:** Technical visitors immediately recognize editor-style navigation. The site becomes searchable even when more projects and writing are added.

**Adaptation for Tanish:** Implement a portfolio search with pages, projects, technologies, resume, social links and contact actions. Offer an obvious Search button and shortcut. Show useful default results and empty states.

**Implementation:** `CommandPalette` built with a semantic dialog and accessible listbox/combobox pattern; `Ctrl+K` and `Cmd+K` open, arrows select, Enter opens, Escape closes, focus returns to trigger. Index static page/project/blog metadata; no external search service needed. Highlight matching text, include a short keyboard help footer; use a 160–220 ms fade/scale transition and reduced-motion fallback.

**Priority:** P1 · medium complexity.

#### R03 — Optional playful companion and small utility controls

**Observed:** A small pixel-style character appeared near the lower/right area and at different positions as the page was browsed. The header contains sound, dark-mode and receipt-machine icons, plus a view counter. I did not validate the full receipt flow or identify the character's exact animation engine.

**Why it works:** A limited playful character adds a memorable human touch to otherwise disciplined engineering UI. The utility controls provide discoveries without expanding the main information hierarchy.

**Adaptation for Tanish:** Create an original small mascot, e.g. a simple stylized robot or coding-themed companion. A more job-oriented utility could be a downloadable portfolio summary or a compact "build log." Do not copy the reference character or images. Keep sound disabled by default and provide a visible hide/pause toggle if you animate it.

**Implementation:** optional lazy-loaded `PortfolioCompanion` using original sprite frames or CSS transforms. Stay within a bounded edge area, never intercept content clicks, avoid following the cursor or obscuring cards. Disable on mobile or under reduced-motion preference. If using sound, only play following explicit opt-in.

**Priority:** P3 · medium complexity. Optional after core website is finished.

**Reference takeaway:** Strongest reference for design details and keyboard UX. The decorative construction grid is valuable as a low-cost visual identity.

---

### 2.5 Abhinav — [abhi.at](https://abhi.at/)

**Visual identity:** white background, centered ~670 px content, monochrome illustrated portrait, lightweight nav pill, inline contact controls, grayscale activity cells and visually rich project images. A fixed folded corner calls attention to a separate experimental page.

#### B01 — GitHub contribution heatmap directly under the intro

**Observed:** Month labels and a dense compact grid of grayscale contribution cells sit above a total activity number and Less–More legend. The chart is placed directly after contact information and before project cards. The page also displays a local-time readout.

**Why it works:** The contribution calendar is immediately recognizable to technical visitors. It provides visual proof of consistency while fitting within a compact footprint.

**Adaptation for Tanish:** Use your actual public GitHub activity (Theciderr only if confirmed as the account to showcase), or a manually maintained development log if data cannot be fetched. Include the time range and link to GitHub. Never inflate counts or display fabricated heatmaps.

**Implementation:** `ContributionHeatmap`, each week a column of seven cells, a four/five-level semantic intensity scale, tooltips with date and count, and a text alternative to the chart. Cache trusted data server-side and show last-updated or unavailable state. Make narrow screens horizontally scroll within the chart only. Avoid client-side secrets.

**Priority:** P1 · medium complexity.

#### B02 — Project cards with real evidence, compact metadata and individual art direction

**Observed:** Two-column project cards display large custom covers: a bold product hero, a blue app mockup, a terminal screenshot on a brown background, or a high-contrast graphic. Titles, descriptions, source/live icons, star counts, live status and small tech marks are arranged efficiently below.

**Why it works:** The image varies with the project identity while content grammar remains constant. A visitor can distinguish visual applications, CLI tools and backend projects immediately.

**Adaptation for Tanish:** Combine this evidence structure with S02's consistency. For web apps show actual screenshot; for backend/API projects show a real request/response, architecture diagram or terminal workflow; for AI projects show a real evaluation/response workflow. Only show genuine GitHub stars/live status and omit optional fields when unavailable.

**Implementation:** shared `ProjectCard` with image area (16:9), heading, bounded summary, short technical evidence and action row. Allow custom cover art via per-project accent tokens but maintain consistent image crop and typography. Preserve separate semantic links instead of nested clickable anchors.

**Priority:** P0 · medium complexity.

#### B03 — A folded page corner leading to a separate interactive developer experience

**Observed and tested:** The upper-right corner shows a folded-paper triangle with a hand-drawn arrow and label. Clicking it navigated to `/os`, a desktop-style experience with wallpaper, clock/calendar/weather widgets, folders and a dock. The homepage remains a normal portfolio.

**Why it works:** It demonstrates frontend skill and exploration without forcing recruiters through an experimental interface. The visual affordance prompts discovery.

**Adaptation for Tanish:** Create a distinct "Lab" or "Playground" route showcasing original interactive utilities: a terminal-inspired project explorer, data-structure visualizer, agent workflow demo or architecture explorer. Borrow the concept of optional discovery, not the operating system replica or brand icons. Use an original visual design and a clear back-to-portfolio control.

**Implementation:** use a small geometric corner-tab or a normal labeled Lab link; lazy-load separate route only when visited. Add contextual tooltips, a mobile-friendly alternative and keyboard access. Keep animations isolated to the Lab; do not make the homepage load its assets.

**Priority:** P3 · high complexity.

**Reference takeaway:** Best for separating professional evidence from ambitious frontend experiments. Build the standard portfolio experience first.

---

### 2.6 Manish Sharma — [manishluci.com](https://manishluci.com/)

**Visual identity:** spacious editorial page, desaturated dark blue text, burgundy primary actions, airy typography with widely tracked uppercase headings, thin separators, and a large illustrated landscape on the right of a split hero.

#### M01 — Narrative hero with an original visual metaphor and contextual navigation

**Observed:** An illustrated network of land tiles (forest, mountains, meadow, river and water) occupies the right side of the hero, encircled by a thin orbit line with a small planet-like marker. Floating burgundy labels link to projects, experience and a leaderboard. A narrow legend of categories sits below. At left, short introductory copy, resume, availability and social actions are immediately available.

**Why it works:** The image communicates identity and creates a world of its own. Clickable labels turn artwork into useful navigation rather than a meaningless decorative 3D effect.

**Adaptation for Tanish:** Design a new visual metaphor reflecting your interests: for instance an abstract illustrated engineering workstation, a cluster of connected software-system objects, or a technical lab landscape with original composition. Use at most three contextual links, e.g. AI experiments, full-stack work and engineering notes. Do not reuse Manish's forest/orbit artwork or exact spatial arrangement.

**Implementation:** generate or commission an original optimized illustration; keep it static initially. Layer proper HTML links on a responsive visual container, position with percentage offsets, and present equivalent links below on mobile. Optional slow accent line or floating motion, no camera-dependent interaction. Provide a short descriptive alt text and preserve legibility in both themes.

**Priority:** P1 · medium/high complexity (asset quality).

#### M02 — Editorial project showcases with layered real screenshots and accessible image gallery

**Observed and tested:** Leading projects use large split rows with layered, slightly angled screenshots on one side and extended problem/solution copy on the other; subsequent projects use two-column image-led layouts. Clicking a project screenshot opened a white gallery dialog over a dark blurred overlay. It contains title, full image, explanatory caption, Previous/Next, current slide index and close button.

**Why it works:** Dense technical products are introduced with memorable covers and remain inspectable at readable size. Captions tell the user what the screenshot proves, instead of merely displaying a picture.

**Adaptation for Tanish:** Use this for top one or two projects, not every entry. Each case study receives 3–5 real screenshots: main user flow, a meaningful system state, architecture or request trace, and test/measurement evidence. Each caption should describe what is visible. Smaller projects use the compact S02/B02 card.

**Implementation:** `FeaturedCaseStudy` and `ProjectGallery` components. Responsive split layout; gallery via native dialog or accessible dialog library; Previous/Next controls, arrow keys/Escape, focus trap/return, lazy loading, image count and `object-fit: contain`. Use 160–220 ms opacity transitions. On small screens use a full-width readable image and persistent controls.

**Priority:** P0 · medium complexity.

#### M03 — Strong editorial hierarchy, contextual availability and skill/project organization

**Observed:** The hero and section headings use distinctive uppercase thin display typography with wide letter spacing. Horizontal rules frame the content; burgundy primary buttons contrast with slate-blue text. An availability capsule states role/location preferences. Projects have category-filter buttons and experience includes visually separated metrics, while skills are categorized by domain.

**Why it works:** A consistent typography and color system elevates the portfolio beyond template aesthetics. Category filters make a large body of work easier to explore, while the role and contact information stay explicit.

**Adaptation for Tanish:** Use one display face and one highly readable UI face, selected from open-license fonts. Organize projects by AI/ML, full-stack, systems, experiments and open source as actually applicable. Add a truthful availability capsule for internships/new-grad roles if desired, and only publish evidence-backed metrics.

**Implementation:** `SectionHeading`, `ProjectFilter` (button group with pressed state; announce filtered count), categorized `SkillGroup`, and `AvailabilityBadge`. Use stable filter state, no excessive reflow motion, readable body sizes; use tracking only for headings and not paragraphs. One accent family is enough.

**Priority:** P0 · low/medium complexity.

**Reference takeaway:** Best high-level art-direction reference for a personal AI/systems engineering brand. Its imagery and project storytelling are stronger than generic hover-heavy cards.

---

## 3. Feature selection matrix

P0 = essential first release; P1 = meaningful enhancement; P2 = optional polish; P3 = experimental.

| ID | Source | Pattern | Primary value | Priority | Effort |
|---|---|---|---|---|---|
| S01 | Sumit | Inline tech badges | Hero scanability | P0 | Low |
| S02 | Sumit | Gradient project previews | Cohesive product imagery | P0 | Medium |
| S03 | Sumit | Expandable proof rows | Credibility and hierarchy | P1 | Medium |
| A01 | Amrit | Minimal dark editorial structure | Legibility | P0 | Low |
| A02 | Amrit | Floating dock | Persistent shortcuts | P1 | Medium |
| A03 | Amrit | Live personality signal | Human identity | P2 | Low |
| D01 | Aditya | Progress portrait | Hero signature | P2 | Medium |
| D02 | Aditya | Photo/product montage | Depth and storytelling | P1 | Medium |
| D03 | Aditya | Interactive bento | Exploration and contact | P1 | Medium |
| R01 | Rinkit | Technical layout guides | Original background character | P1 | Low |
| R02 | Rinkit | Command palette | Keyboard-first UX | P1 | Medium |
| R03 | Rinkit | Companion/utility | Optional delight | P3 | Medium |
| B01 | Abhinav | Contribution chart | Evidence of consistency | P1 | Medium |
| B02 | Abhinav | Evidence-rich project cards | Recruiter scanning | P0 | Medium |
| B03 | Abhinav | Separate lab experience | Frontend capability | P3 | High |
| M01 | Manish | Illustrated narrative hero | Distinctive visual brand | P1 | Med/high |
| M02 | Manish | Editorial showcase + gallery | Deep project proof | P0 | Medium |
| M03 | Manish | Editorial system + filters | Brand, hierarchy, discoverability | P0 | Low/med |

**Important overlaps to resolve:** S02 and B02 should be one card system; M02 is its featured case-study variant. Choose either D02 montage or M01 illustrated world for the main hero—not both. Use A03 or D01, not both. Use a standard header as the primary navigation and optionally A02 as mobile utilities or an unobtrusive desktop shortcut dock. R02 complements either.

---

## 4. Proposed original visual direction: "Engineering Notebook"

This is a suggested design for your portfolio, not a recreation of any of the six sites. All values in this section are implementation starting points.

### 4.1 Design system

| Token | Light | Dark |
|---|---|---|
| Page background | #F7F8FA | #101318 |
| Card surface | #FFFFFF | #191E25 |
| Primary text | #17232F | #F2F5F7 |
| Secondary text | #536477 | #A8B6C5 |
| Border | #DCE2E8 | #303944 |
| Main accent | #087F83 | #5AD5CB |
| Subtle accent surface | #E4F4F2 | #173B3B |
| Technical dot/line | #D7E0E6 | #27313D |

- Typography: an open-license sans such as Manrope or Inter for interface and body; optional IBM Plex Mono for technical labels, dates and metrics. Avoid font overload.
- Desktop hero: 48–64 px headline using fluid clamp; body 16–18 px, 1.55–1.65 line height. Section headings 26–34 px; card titles 18–22 px. Mobile hero 32–40 px.
- Layout: max-width ~1080 px for major sections, 680–740 px for long prose. Desktop outer padding 32 px; mobile 20 px. Section gap 56–88 px; card grid gap 16–24 px. Use a consistent 4/8 px spacing scale.
- Corners: 12–16 px for standard media/card surfaces; 8 px for small controls; pill only for statuses and navigation groups.
- Background: clean page, faint technical dot field limited to hero or lab header; optionally a single soft teal radial wash. No site-wide pulsing gradients, excessive blur or heavy random patterns.
- Images: your own portrait, real project screenshots, original architecture diagrams and original illustration. Consistent framing and no stock photos depicting unrelated people.

### 4.2 Homepage structure

1. **Navigation:** name/monogram, Work, About, Notes, Contact, theme and accessible search button.
2. **Hero:** identity and concise positioning, one sentence of technical strengths with S01 badges. CTAs: Explore work and Resume. Optional M01 original illustration or D02 montage to the right; truthful availability tag.
3. **Featured work:** 1–2 substantial case studies with large original screenshot compositions (M02); 3–4 other evidence cards (S02/B02). Filters after the initial highlights, not before visitor sees anything.
4. **Engineering proof:** real GitHub heatmap (B01), verified contributions/achievements and actual education/experience rows (A01/S03).
5. **About / toolbox:** a compact bento (D03), actual interests/current learning and relevant categorized skills; no decorative percentages for skill proficiency.
6. **Writing:** only published notes or clearly labeled drafts, image-led if useful. Short preview with date and topics.
7. **Contact:** direct email and GitHub/LinkedIn. Booking link only if you have a real booking workflow. Keep resume accessible.
8. **Optional Lab:** distinct route for frontend experiments, not essential to accessing career information.

### 4.3 Asset production checklist

| Asset | Source | Treatment |
|---|---|---|
| Hero portrait | Your own photograph | 1:1 crop, neutral backing, alt text |
| Signature hero art | Original generated/commissioned illustration | 3:2 landscape or transparent cutout; compress, avoid text in image |
| Project cover | Actual screenshot / original composition | 16:9, shared frame style; custom accents |
| Case-study gallery | Actual screenshots, test reports, architecture images | 3–5 per flagship project; explanatory captions |
| Tech icons | Appropriately licensed icon set | 16–20 px; names/text equivalents |
| Lab art and mascot | Original artwork | Optional sprite or CSS animation, isolated from main site |
| Social/OG preview | Original portfolio branding | 1200×630 recommended composition |

For screenshot artwork: capture at readable resolution, hide secrets and personal data, choose realistic state with useful content rather than dummy lorem ipsum. Keep the unrotated source for the gallery; use angle/crop only in decorative covers.

---

## 5. Motion and interaction specifications

All timings are proposed—not measured source values.

| Interaction | Recommended behavior | Timing |
|---|---|---|
| First entry | Heading and media fade/translate up 6–12 px; no blocking loader | 300–450 ms |
| Below-fold section | Optional one-time subtle opacity/translate, content always visible with JS off | 250–350 ms |
| Card pointer/focus | Highlight border, image scale 1.02–1.035, link indicator | 180–250 ms |
| Tech badge | Text/border accent, no layout shift | 120–160 ms |
| Dock item | Highlight pill; optional very small scale | 150–200 ms |
| Project filters | Instant content update, short opacity transition | 120–180 ms |
| Accordion | Expand height plus small opacity transition | 180–250 ms |
| Bento contact | Replace preview with clear actions | 180–250 ms |
| Command palette | Overlay fade + dialog enter; focus search immediately | 160–220 ms |
| Screenshot gallery | Fade dialog/image; explicit next/previous | 160–220 ms |
| Theme | Brief color transition only | 150–200 ms |
| Progress ring | Single initial sweep to real progress | 500–800 ms |
| Optional mascot | Low-frequency original sprite or idle motion; hide/pause | User-controllable |

Use a standard ease-out such as cubic-bezier(0.22, 1, 0.36, 1). Prefer transform and opacity. Do not animate every line, force scroll effects, autoplay audio or rely on cursor movement for content. Disable decorative transforms, loops and smooth scroll for reduced motion. Use CSS for small effects and a motion library only when coordinated interactions justify it.

### CSS starting point (illustrative)

```css
:root {
  --page: #f7f8fa;
  --surface: #fff;
  --text: #17232f;
  --muted: #536477;
  --border: #dce2e8;
  --accent: #087f83;
  --grid-dot: #d7e0e6;
  --ease-out: cubic-bezier(.22, 1, .36, 1);
}
.hero-pattern {
  position: relative;
  isolation: isolate;
}
.hero-pattern::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-image: radial-gradient(var(--grid-dot) .8px, transparent 1px);
  background-size: 16px 16px;
  mask-image: linear-gradient(to bottom, #000, transparent 75%);
}
.project-media {
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 12px;
}
.project-media img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 240ms var(--ease-out);
}
@media (hover: hover) {
  .project-card:hover .project-media img { transform: scale(1.025); }
}
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 6. Engineering architecture for implementation

Suggested stack: Next.js/React + TypeScript, Tailwind CSS or CSS modules, accessible dialog primitives, a small icon library and optional Motion for coordinated effects. These are implementation recommendations, not verified dependencies of the source portfolios.

```text
src/
  app/
    page.tsx
    projects/
      page.tsx
      [slug]/page.tsx
    notes/
    lab/
  components/
    layout/
      Header.tsx
      UtilityDock.tsx
      SectionHeading.tsx
      Footer.tsx
    hero/
      Hero.tsx
      TechBadge.tsx
      HeroArtwork.tsx
      AvailabilityBadge.tsx
    projects/
      ProjectCard.tsx
      ProjectPreview.tsx
      FeaturedCaseStudy.tsx
      ProjectGallery.tsx
      ProjectFilter.tsx
    proof/
      ContributionHeatmap.tsx
      EvidenceAccordion.tsx
      TimelineRow.tsx
    about/
      BentoGrid.tsx
      ContactCard.tsx
      SkillGroup.tsx
    ui/
      CommandPalette.tsx
      ThemeToggle.tsx
      Tooltip.tsx
  content/
    projects.ts
    experience.ts
    skills.ts
    notes.ts
  lib/
    github.ts
  styles/
    tokens.css
    globals.css
public/
  images/
    portrait/
    projects/
    hero/
    lab/
```

Use typed, reusable project data with fields such as title, slug, description, category, cover image + alt, gallery images + captions, stack, source link, demo link, evidence, status, and optional metrics. Never manufacture missing metrics; omit missing fields or show an honest unavailable state. Keep static content server-rendered. Only the theme, search, filters, live signal and gallery require client-side interactivity.

---

## 7. Implementation roadmap and acceptance criteria

### Phase 1 — Essential portfolio (P0)
- Implement tokens, responsive layout and one navigation system.
- Build hero, resume CTA and inline tech badges.
- Prepare 4–6 real project covers; implement shared card and flagship case study with gallery.
- Add clear contact, education/experience and categorized skills.
- Ensure light/dark mode both look intentional.

### Phase 2 — UX differentiation (P1)
- Add one restrained background motif and original artwork OR montage.
- Add genuine contribution heatmap, evidence accordions and command palette.
- Add a four-card bento and, if useful, dock shortcuts.
- Verify real links and metadata, improve focus behavior and measure performance.

### Phase 3 — Personality (P2/P3)
- Add exactly one live personal element if meaningful.
- Build an optional Lab route with an original interactive demo.
- Add mascot only if it adds genuine delight and cannot obstruct navigation.

### Acceptance checklist
- [ ] In the first screen, a recruiter can identify the person, role focus, resume and project/contact routes.
- [ ] No unverified employment, open-source work, ratings, metrics or availability claims.
- [ ] Each core project includes an actual image, specific outcome, role, stack and verified working link where available.
- [ ] Case-study images are accessible full-size, captioned and keyboard navigable.
- [ ] Desktop and mobile layouts tested at approximately 360, 390, 768, 1024 and 1440 px; no accidental horizontal scroll, clipped text or overlapped controls.
- [ ] Search works with Ctrl/Cmd+K, arrows, Enter and Escape; focus returns on close.
- [ ] All controls have names, visible focus and touch-friendly hit areas; contrast checked against WCAG AA targets.
- [ ] Motion respects prefers-reduced-motion; sound is off unless explicitly activated.
- [ ] Real images use meaningful alt text, explicit dimensions, modern formats and lazy loading below fold; no private data exposed.
- [ ] Aim for LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms on representative devices/conditions. Measure rather than claim.
- [ ] Hero image optimized; avoid loading a heavy animation/3D engine for the first screen.
- [ ] No copied third-party portrait, logo composition, proprietary interface, signature artwork, text or source code.
- [ ] Site title, favicon, metadata, social share image and resume are current.
- [ ] Basic analytics may be added if desired; do not expose private data or secrets.

---

## 8. Decision rules for an implementing AI/coding agent

1. Treat observed references as principles and behavioral inspiration, not as an instruction to clone.
2. Inspect the existing project architecture before modifying it. Preserve working routing, assets and functionality.
3. Prioritize P0; do not add optional widgets until the main user journey works end to end.
4. Use original content and assets. If a screenshot, user metric, link or personal detail is missing, ask for it or omit it—never invent it.
5. Make the design system internally consistent; choose one hero approach, one card grammar and one accent palette.
6. Keep a visible route back to standard projects/resume from any experimental page.
7. Test keyboard, mobile, light/dark themes and reduced motion. Report what was actually tested.
8. Do not implement an animation that prevents a user from reading, scrolling or navigating.
9. Before release, verify all project/demo links, image captions, forms and real data sources.

## 9. Sources / visual revisit guide

These are the direct public references used, with useful areas to revisit. The observations in section 2 refer to live browser inspection on the research date and public page structure; the implementation details are original recommendations.

| Source | Where to look |
|---|---|
| [Sumit](https://www.sumitx.me/) | Hero inline badges, experience/open-source rows, featured project image grid |
| [Amrit](https://amritwt.me/) | Dark hero, work list, persistent bottom dock, fractional-year signal |
| [Aditya](https://www.adityajha.site/) | Portrait countdown, overlap montage, patterned rails, bento/contact interaction |
| [Rinkit](https://rinkitadhana.com/) | Dotted hero and dashed guides, header search palette, project grid and character |
| [Abhinav](https://abhi.at/) | Hero GitHub heatmap, cover-card grid, folded developer corner; [observed separate experience](https://abhi.at/os) |
| [Manish](https://manishluci.com/) | Illustrated navigation hero, editorial headings, project filters and screenshot gallery |

**Final recommendation:** Adopt the restraint of Amrit, clarity of Sumit and Abhinav, spatial detail of Rinkit, and narrative quality of Aditya and Manish. Build an identifiable portfolio around your own accomplishments instead of maximizing the number of animations.
