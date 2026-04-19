# Design Brief — Sathi Ride

**Direction:** Premium modern tech — energetic yet refined. Movement + connection.
**Tone:** Bold consumer startup. Vibrant teal primary with warm coral accent.

**Color Palette (Updated OKLCH)**

| Token | Light | Dark | Purpose |
| --- | --- | --- | --- |
| Primary | Teal `0.52 0.17 185` | Teal `0.68 0.18 185` | Connection, CTAs, primary actions |
| Secondary | Coral `0.64 0.2 28` | Coral `0.72 0.2 28` | Energy, accents, highlights |
| Background | Cool off-white `0.97 0.008 185` | Deep teal-dark `0.11 0.02 195` | Base surface |
| Foreground | Near-black `0.13 0.018 195` | Off-white `0.93 0.01 185` | Text, primary content |
| Muted | `0.92 0.01 185` | `0.2 0.025 195` | Secondary text, disabled states |
| Destructive | Red `0.55 0.22 27` | Red `0.62 0.24 27` | Destructive actions |

**Typography**

| Tier | Font | Usage | Weight | Size |
| --- | --- | --- | --- | --- |
| Display | Bricolage Grotesque | Headlines, branding | 400–700 | 32–48px |
| Body | General Sans | Body text, UI labels, descriptions | 400–500 | 14–18px |
| Mono | Geist Mono | Code, timestamps, tech details | 400 | 12–14px |

**Shape Language**

| Element | Radius | Usage |
| --- | --- | --- |
| Cards, inputs | 12px | Default container radius |
| Buttons, badges | 8px | Interactive components |
| Pills, toggles | 24px | Rounded accent elements |
| Edges | 0px | Rare, for brutalist accents |

**Structural Zones**

| Zone | Background | Border | Shadow | Details |
| --- | --- | --- | --- | --- |
| Header | Elevated with gradient accent bar | Subtle bottom border | `shadow-elevated` | Brand logo, user profile, dark mode toggle |
| Hero/Search | `bg-muted/10` gradient | None | `shadow-subtle` | Location inputs, "Find Sathi" button |
| Cards (riders) | `bg-card` | `border-border` | `shadow-subtle` | Hover lifts with `shadow-elevated`, accent bar at top |
| Footer | `bg-muted/40` | `border-t border-border` | None | Contact details, support links |
| Sidebar (mobile) | `bg-card` | `border-r border-border` | `shadow-elevated` | Navigation, theme toggle |

**Elevation & Depth**

- **Ground**: `bg-background` with no shadow
- **Raised**: `bg-card` with `shadow-subtle` (default state)
- **Floating**: Hover state with `shadow-elevated`, slight scale lift (1.02)
- **Modal**: Dark overlay, `bg-popover` with `shadow-elevated`

**Component Patterns**

- **Buttons**: Primary (gradient accent), Secondary (muted background), Tertiary (text-only)
- **Inputs**: Bordered boxes with `bg-input`, focus ring using `--ring` color
- **Profile Cards**: Image top, name/label/distance, action button bottom, hover lifts
- **Chat UI**: Message bubbles with sender/receiver distinction, timestamp, read receipts
- **Badges**: Inline labels for status ("Nearby Rider", "Same Route", "Verified")

**Motion & Animation**

- **Entrance**: `fade-in` (0.3s) + `slide-up` (0.3s) for cards, modals
- **Hover**: `shadow-elevated` + subtle scale (1.02) on cards, buttons
- **Loading**: `pulse-soft` (2s infinite) for skeleton content, fetch state
- **Floating**: `float` (3s infinite) for decorative accents, background elements
- **Transitions**: `transition-smooth` (0.3s cubic-bezier) for all interactive elements

**Constraints & Anti-patterns**

- No full-page gradients; use gradient accents sparingly (header, buttons, hero)
- No rainbow palettes; stick to teal/coral + neutrals
- No generic shadows; use `shadow-subtle` or `shadow-elevated` exclusively
- No arbitrary border-radius; use defined shape tokens (0, 8px, 12px, 24px)
- No text-only CTAs; all primary actions use gradient or solid primary color
- No color shifts in dark mode; maintain consistent hierarchy via lightness tuning only

**Signature Detail**

Custom animated background showing stylized vehicles + riders moving through natural environments in layered depth (parallax). SVG patterns with soft gradients, reinforcing the concept of travel and connection. Sathi logo: two abstract figures riding together on a vehicle along a route line, using primary + secondary colors.

**Differentiation**

Premium modern tech aesthetic inspired by Rapido but elevated through custom branding, smooth motion library interactions, and atmospheric design details. Emphasizes the social discovery aspect (matching with strangers) through warm, friendly UI while maintaining premium positioning through refined typography and intentional spacing.
