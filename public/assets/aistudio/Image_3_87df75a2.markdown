---
name: Obsidian Cybernetic Luxury
colors:
  surface: '#13121c'
  surface-dim: '#13121c'
  surface-bright: '#393843'
  surface-container-lowest: '#0d0d17'
  surface-container-low: '#1b1b24'
  surface-container: '#1f1f29'
  surface-container-high: '#292933'
  surface-container-highest: '#34343e'
  on-surface: '#e4e1ef'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#e4e1ef'
  inverse-on-surface: '#302f3a'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#ffb0cd'
  on-tertiary: '#640039'
  tertiary-container: '#f751a1'
  on-tertiary-container: '#570032'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#ffd9e4'
  tertiary-fixed-dim: '#ffb0cd'
  on-tertiary-fixed: '#3e0022'
  on-tertiary-fixed-variant: '#8c0053'
  background: '#13121c'
  on-background: '#e4e1ef'
  surface-variant: '#34343e'
typography:
  display-xl:
    fontFamily: Space Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.03em
  display-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '600'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.04em
  label-code-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
  space-2xl: 4rem
---

## Brand & Style

This design system establishes an ultra-high-end cyberpunk aesthetic merged with dark sci-fi minimalism. Rejecting chaotic, distressed street-brutalism, it draws inspiration from high-concept laboratory systems, aerospace HUDs, and luxury hardware interfaces. The brand evokes technical superiority, surgical precision, and visionary engineering. 

Visual characteristics include:
- Deep cosmic fields layered behind precision-cut translucent surfaces.
- Specular holographic gradients restrained strictly to micro-accents and focal highlights.
- Terminal-driven typographic treatments counterbalanced by architectural display geometry.
- Ambient luminescence (subsurface glows, beamlines, and localized photon blurs) in place of standard diffuse drop shadows.

## Colors

The palette operates in strict dark mode, anchored by deep-space obsidian (#080811) and cosmic dark navy (#0B0F19). Color acts as directional energy and data state rather than broad decorative fills.

### Color Tokens & Roles
- **Base Canvas:** `#080811` (Obsidian Core) — non-reflective foundational plane.
- **Surface Elevation:** `#0B0F19` (Cosmic Void) — elevated layer base.
- **Primary Energy:** `#8B5CF6` (Electric Violet) with highlight `#A855F7` — brand lineage, primary actions, critical state indicators.
- **Secondary Beam:** `#06B6D4` (Neon Cyan) with highlight `#22D3EE` — operational metrics, navigational anchors, terminal prompts.
- **Tertiary Flare:** `#EC4899` (Hot Magenta) — anomalies, live signals, and high-impact calls to action.
- **Glass Borders:** 1px stroke using `rgba(6, 182, 212, 0.20)` (Cyan Subsurface) and `rgba(139, 92, 246, 0.30)` (Violet Field).
- **Text & Foreground:** Primary text rests at `#F8FAFC` (98% white with cool blue cast), secondary text at `#94A3B8` (Slate), and muted technical metadata at `#475569`.

## Typography

The typographic hierarchy implements a rigid tri-font system:
1. **Space Grotesk (Display & Headers):** Geometric, mechanical, yet highly refined. Conveys architectural solidity and forward-thinking structural scale.
2. **Inter (Body Text):** Maximum readability across high-contrast, low-light displays. Softens the extreme mechanical nature of headers to prevent visual fatigue.
3. **JetBrains Mono (System Telemetry & Chips):** Reserved strictly for code blocks, terminal chips, technical stats, tags, and indexing prefixes (e.g., `SYS.01`, `EXEC_INIT`).

All uppercase tracking in headers and monospaced tags must maintain subtle positive letter spacing (`0.04em` to `0.08em`) to preserve crisp character boundaries against glass surfaces.

## Layout & Spacing

The structural layout utilizes a 12-column fluid grid system with controlled maximum container constraints (max 1440px width on desktop) to emulate wide-format engineering cockpits.

### Breakpoints & Reflow
- **Desktop (1024px+):** 12 columns, 1.5rem gutters, 3rem margins. Content leverages asymmetrical multi-column layouts where terminal readouts and metric cards flank key portfolio features.
- **Tablet (768px – 1023px):** 8 columns, 1.25rem gutters, 2rem margins. Complex side-by-side terminal monitors collapse into stacked functional trays.
- **Mobile (< 768px):** 4 columns, 1rem gutters, 1.25rem margins. All telemetry cards stack vertically with persistent status bars anchoring key project links.

Vertical cadence is driven by modular multiples of 8px. Negative space is intentional and deep, reinforcing the vacuum of deep space.

## Elevation & Depth

Visual hierarchy uses physical glass layering and directed photonic luminescence rather than muddy black drop shadows.

### Glassmorphism & Tonal Depths
- **Layer 0 (Canvas):** Base background `#080811` textured with an ultra-subtle, non-distracting grid texture (1px dot grid at 4% cyan opacity).
- **Layer 1 (Frosted Glass Panels):** `rgba(11, 15, 25, 0.65)` with `backdrop-filter: blur(16px)` and a 1px border gradient transitioning from `rgba(6, 182, 212, 0.2)` to `rgba(139, 92, 246, 0.1)`.
- **Layer 2 (Floating Pods & Modals):** `rgba(15, 23, 42, 0.85)` with `backdrop-filter: blur(24px)` and a 1px border stroke using `rgba(139, 92, 246, 0.3)`.

### Chromatic Light Shields (Glows)
- **Subsurface Glows:** Large, diffused ambient glows positioned behind interactive cards: `radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(6, 182, 212, 0) 70%)` with a `blur(48px)` envelope.
- **Active Edge Glow:** On interactive state hover, glass panel borders shift to `rgba(34, 211, 238, 0.6)` with an exterior `box-shadow: 0 0 20px -3px rgba(6, 182, 212, 0.35)`.

## Shapes

The design system operates at level 1 (Soft), retaining a surgical, engineered silhouette. Rounded forms are strictly minimized to preserve high-tech ergonomics:
- Default components (buttons, input fields, panels) feature `0.25rem` (4px) corner radii.
- Large floating containers and modal overlays peak at `0.5rem` (8px).
- Terminal status chips and pills use a calculated micro-bevel or a strict `2px` to `4px` corner to avoid generic pill aesthetics and maintain architectural precision.
- Subtle 45-degree chamfers (clipped corners via CSS `clip-path`) are permissible on primary showcase cards and action trigger tags.

## Components

### Buttons
- **Primary Cyber-Action:** Built on a violet-cyan gradient fill (`linear-gradient(135deg, #8B5CF6, #06B6D4)`), 1px inset highlight, `4px` border radius, uppercase Space Grotesk text, and an outer `0 0 16px rgba(139, 92, 246, 0.4)` emission on hover.
- **Secondary Ghost Action:** `rgba(11, 15, 25, 0.7)` background, 1px border `rgba(6, 182, 212, 0.3)`. On hover, the border flashes to cyan `#22D3EE` with a subtle scanline shift.
- **Terminal Micro-Button:** JetBrains Mono font, 11px uppercase, zero background, bracketed by glyph markers (e.g., `[ RUN_DEMO ]`).

### Glassmorphism Cards
- Multi-layered containers with frosted blur (`backdrop-blur-md`), deep navy semi-translucent base, and directional gradient borders (`border-cyan-500/20` at top-left fading to `border-purple-500/30` at bottom-right).
- Header zones feature monospaced category coordinates (`// SYS.04_ARCH`) and status pings.

### Terminal Chips & Status Indicators
- Structured with JetBrains Mono, `11px`, letter-spaced, wrapped in `rgba(6, 182, 212, 0.08)` surface with a 1px border `rgba(6, 182, 212, 0.25)`.
- Live telemetry chips contain an animated glowing ping dot (`#22D3EE` or `#EC4899`) signaling active states or production deployment.

### Code Blocks & Technical Metrics
- Surface uses `#080811` with an elevated 1px inset stroke. Syntax highlights strictly mirror the system colors: Cyan (variables/props), Violet (keywords/functions), Hot Magenta (constants/errors).
- Metric counters integrate oversized Space Grotesk digits over small monospaced unit labels.

### Form Inputs
- Sleek obsidian troughs (`#080811`) with bottom-weighted 1px cyan borders. Active focus triggers an upward electric violet accent illumination with zero default browser outlines.

### Checkboxes & Toggle Switches
- Checkboxes use square 14px boxes with a 1px cyan border. Selected state illuminates with a solid violet core and neon drop shadow.
- Toggles utilize hard-edged sliding blocks reminiscent of physical aerospace server rack switches.