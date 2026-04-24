# Personal Developer Portfolio Spec

## Objective
Create a premium portfolio landing page that feels like a futuristic SaaS dashboard mixed with a stylized personal brand hero section.

## Core Direction
- Futuristic, premium, clean, minimal, tech-focused
- Dark mode with purple neon accents
- Real product interface feel, not a generic portfolio
- Elegant, confident, creative, polished
- Desktop-first landing page

## Art Direction
- Mood: elegant, futuristic, confident, creative, premium
- Avoid: childish design, messy layout, gamer style, cyberpunk clutter, noisy backgrounds
- Keep balance, readability, and high-end presentation

## Color System
- Primary background: near-black / deep violet
- Secondary background: dark purple gradients
- Accent: vibrant purple / electric violet
- Supporting accents: subtle blue and soft pink if needed
- Primary text: off-white
- Secondary text: muted gray-lilac
- Status accents: soft green
- Use glow only for emphasis

## Layout
- Full-screen hero/dashboard composition
- Three-column feeling:
  1. Left sidebar navigation
  2. Main hero content with avatar and intro
  3. Right analytics / activity / summary cards
- Strong spacing, generous padding, clean alignment
- Rounded cards, soft borders, subtle glassmorphism panels

## Main Hero Section
- Large centered stylized 3D avatar of a young developer
- Polished, semi-realistic, soft features, modern hairstyle, subtle beard, black shirt
- Calm, confident, approachable expression
- Soft studio lighting
- Matte skin, no oily highlights
- Avatar is the visual centerpiece

## Left Sidebar
### Include
- Minimal logo / initials at the top
- Role label: DEVELOPER
- Navigation items:
  - Home
  - Projects
  - Skills
  - Experience
  - Activity
  - Contact
- Small availability status card near the bottom
- Download CV button
- Tiny copyright text

## Center Content
### Top Badge
- Welcome to my portfolio

### Main Heading
- Hi, I'm Felipe Sakai

### Subheading
- Full Stack Developer

### Short Paragraph
- I build scalable, secure and reliable applications with clean code and great user experience.

### Primary Buttons
- View Projects
- Contact Me

### Tech Stack Icons Row
- Node.js
- TypeScript
- React
- PostgreSQL
- Docker

## Featured Project Area

### Project Overview
- This section should present the main featured project as a premium product card.

### Project Card Structure
- Project name: CineSaaS
- Project label: In Progress
- Project description:
  - Multi-tenant SaaS platform for cinema management with advanced RBAC, movies, sessions, and analytics.
- Tags:
  - Node.js
  - TypeScript
  - PostgreSQL
  - Docker
- Progress bar: around 70%

### Project Parts To Build Later
1. Main project card container
2. Project title and status badge
3. Description block
4. Tag list
5. Progress bar
6. Embedded dashboard preview
7. Supporting micro-metrics or labels inside the card

### Embedded Preview
- Include a small dashboard preview inside the project card
- Keep it subtle and integrated into the card
- Should look like a real product screenshot or internal panel

## Right Side Panels
### Top Status Card
- Current Status
- Status: Available
- Building the future one line of code at a time.
- Local time area
- Location: Sao Paulo, Brazil

### Overview Card
- Projects completed
- Commits this month
- Code quality
- Uptime
- Use mini line charts or metric cards

### Recent Activity Card
- Pushed 3 commits to CineSaaS
- Implemented JWT refresh rotation
- Optimized database queries
- Fixed minor bugs and improved performance

## UI Style
- Card-based layout
- Soft purple borders
- Subtle transparency
- Low-opacity background blur
- Delicate shadows
- Modern sans serif typography
- Bold, large headings
- Clean body text
- Consistent iconography
- Small glows behind key elements, restrained

## Image And Render Quality
- Ultra-detailed UI mockup
- High-end product design presentation
- Sharp typography
- Clean rendering
- No clutter
- No low-quality icons
- No distorted text if possible
- Premium Behance / Dribbble style

## Constraints
- Do not make it look like a gaming dashboard
- Do not use too many colors
- Do not overcrowd the screen
- Do not make the avatar cartoonish
- Keep the interface realistic enough to be coded as a real site
- Maintain strong visual hierarchy

## Output Format
- High-fidelity landing page mockup
- Desktop view
- 16:9 composition
- Portfolio + SaaS dashboard hybrid
- Professional, artistic, memorable

## Implementation Notes
- Do not start building yet
- First confirm layout structure and project breakdown
- Use this file as the source spec for the next step
- If a deviation from the reference would improve the design, consult before changing it

## Locked Decisions
- Framework: Next.js + React + TypeScript
- Styling: Tailwind CSS + CSS variables
- Scope: front-end only
- Avatar strategy: use a ready image/3D asset
- Keep the experience desktop-first
- Visual reference: follow `Concept Port.png` closely
- Typography direction: modern and clean sans serif
- Font family: Inter
- Motion direction: more animated, but still premium and restrained
- Motion details: soft hover states, smooth entrance animations, subtle card lift
- Page structure: one-screen premium composition, close to the reference

## Implementation Checklist

### Stage 0. Input Checkpoints
- Confirm avatar PNG dimensions and aspect ratio before placing it
- Confirm CV file/link target before wiring the button
- Confirm whether social links will exist in this version
- Confirm whether the local time should be static or live
- Confirm any real project data that must not be invented

### Stage 1. Project Foundation
- Create the app with Next.js, React, and TypeScript
- Set up the base folder structure
- Wire Tailwind to CSS variables
- Define the initial global theme tokens
- Add Inter as the base font

### Stage 2. Design System
- Set background, accent, and text tokens
- Define spacing, radius, border, and shadow scales
- Define glass opacity and blur values
- Define glow intensity rules
- Define card hover and lift behavior

### Stage 3. Layout Shell
- Build the full-screen desktop canvas
- Create the three-column composition
- Lock the left sidebar width
- Lock the right panel width
- Keep the center area visually dominant

### Stage 4. Sidebar Build
- Add the FS logo / initials block
- Add the role label
- Add navigation items and active state
- Add the availability card
- Add the Download CV button
- Add the copyright footer

### Stage 5. Hero Build
- Add the welcome badge
- Add the main heading and subtitle
- Add the short supporting paragraph
- Add the primary CTA buttons
- Add the tech stack row
- Place and size the avatar as the focal point

### Stage 6. Project Card Build
- Build the CineSaaS container
- Add the title and status badge
- Add the description copy
- Add the tags row
- Add the progress bar
- Add the embedded dashboard preview
- Add any supporting small metrics

### Stage 7. Right Panel Build
- Add the current status card
- Add the local time and location block
- Add the overview metrics card
- Add the mini charts or sparkline visuals
- Add the recent activity card

### Stage 8. Motion Layer
- Add soft hover states to buttons and cards
- Add entrance animations to the main blocks
- Add subtle lift on interactive surfaces
- Keep motion smooth and premium
- Avoid motion that feels playful or loud

### Stage 9. Visual Polish
- Tighten spacing and alignment
- Improve contrast between card layers
- Check heading hierarchy and readability
- Reduce clutter and excess glow
- Validate that the result still feels like a real product interface

### Stage 10. Final Review
- Confirm the desktop composition matches the reference
- Confirm the page still works as a one-screen premium layout
- Confirm all labels and metrics are accurate
- Confirm no design choice drifted too far from the spec
- Confirm no critical decision was made without consultation

## Planned File Structure

### App Router
- `app/layout.tsx`: global shell and metadata
- `app/page.tsx`: portfolio landing page entry
- `app/globals.css`: global styles and CSS variables

### Content And Data
- `data/portfolio.ts`: static copy, labels, metrics, and nav items
- `data/social.ts` or `data/contact.ts`: optional contact targets if needed

### Components
- `components/layout/portfolio-shell.tsx`: overall page composition
- `components/sidebar.tsx`: left navigation column
- `components/hero.tsx`: center intro section
- `components/avatar.tsx`: avatar image wrapper and sizing logic
- `components/tech-stack.tsx`: stack icon row
- `components/project-card.tsx`: CineSaaS featured project card
- `components/status-card.tsx`: current status panel
- `components/overview-card.tsx`: metrics panel
- `components/activity-card.tsx`: recent activity panel
- `components/ui/button.tsx`: shared button style
- `components/ui/card.tsx`: shared card wrapper

### Public Assets
- `public/`: avatar PNG, icons, and any decorative media

## Build Order
1. Set up the app shell and global theme
2. Add shared UI primitives
3. Build the sidebar
4. Build the hero section
5. Add the avatar and stack row
6. Build the featured project card
7. Build the right panels
8. Add motion and hover behavior
9. Polish spacing, contrast, and hierarchy
10. Final review against the reference

## Component Details

### `app/layout.tsx`
- Define the root HTML structure
- Apply global metadata
- Load the base font
- Wrap the app with the global theme shell

### `app/page.tsx`
- Compose the full landing page
- Keep it as a thin entry point
- Pass data into the main shell and sections

### `app/globals.css`
- Declare CSS variables for the theme
- Set base body background and text color
- Define shared scrollbar and selection styles
- Support the glass and glow visual language

### `data/portfolio.ts`
- Store hero copy
- Store nav labels
- Store project data
- Store overview metrics and activity items

### `components/layout/portfolio-shell.tsx`
- Handle the overall page grid
- Position sidebar, hero, and right panels
- Keep spacing and proportions consistent with the reference

### `components/sidebar.tsx`
- Render the logo / initials
- Render the role label
- Render navigation items
- Render the availability card
- Render the CV button and footer

### `components/hero.tsx`
- Render the welcome badge
- Render the heading, subheading, and paragraph
- Render the CTA buttons
- Render the tech stack row
- Reserve space for the avatar focus area

### `components/avatar.tsx`
- Display the provided avatar PNG
- Handle sizing, cropping, and alignment
- Keep the avatar visually dominant
- Add subtle glow or shadow if needed

### `components/tech-stack.tsx`
- Render the technology icons or badges
- Keep spacing compact and clean
- Use consistent icon treatment

### `components/project-card.tsx`
- Render the CineSaaS featured project
- Include title, badge, description, and tags
- Include progress display
- Include the embedded dashboard preview area

### `components/status-card.tsx`
- Render the current availability panel
- Show status, time, and location
- Keep the visual tone calm and premium

### `components/overview-card.tsx`
- Render the four overview metrics
- Show compact chart or sparkline visuals
- Keep numbers prominent and labels secondary

### `components/activity-card.tsx`
- Render the recent activity feed
- Keep each item short and scannable
- Use a subtle hierarchy between icon, title, and timestamp

### `components/ui/button.tsx`
- Provide shared button styling
- Support primary and secondary variants
- Support hover, focus, and active states

### `components/ui/card.tsx`
- Provide shared card framing
- Support border, blur, shadow, and radius styles
- Keep the card style consistent across panels

### `public/`
- Store the avatar PNG
- Store any small icons or decorative assets
- Keep assets optimized for fast loading
