# Nova Decor --- Design System

> Reverse-engineered design specification based on the publicly visible
> Avéon Framer website: https://aveon.framer.website/\
> This is an implementation-oriented reconstruction, not the original
> source design file. Exact font names, color values, spacing tokens,
> breakpoints, and animation timings are not exposed reliably by the
> public page; values marked **estimated** should be verified against
> the live site or original Framer project.

## 1. Design direction

**Core aesthetic:** contemporary luxury interior-design editorial.

The experience should feel: - Quiet, refined, warm, and architectural. -
Image-led, with generous negative space. - Premium without looking
ornate or excessively decorative. - Editorial rather than conventionally
corporate. - Human and livable: luxury balanced with comfort and
function.

**Design principles** 1. Let large, high-quality interior photography
carry the emotional impact. 2. Use typography and whitespace to create
hierarchy instead of heavy UI decoration. 3. Keep layouts calm and
structured, with occasional asymmetry to add editorial character. 4. Use
restrained color, subtle borders, and minimal shadows. 5. Make project
details, services, and calls to action easy to scan.

## 2. Brand personality

  -----------------------------------------------------------------------
  Attribute                           Direction
  ----------------------------------- -----------------------------------
  Positioning                         Premium interior design studio

  Tone                                Confident, thoughtful, warm,
                                      understated

  Visual mood                         Architectural, tactile, timeless

  Content voice                       Clear, considered, personal

  Avoid                               Neon accents, loud gradients,
                                      playful UI, excessive rounded
                                      cards, dense layouts
  -----------------------------------------------------------------------

## 3. Color system

The live page suggests a restrained, warm-neutral visual language. The
following are **suggested starting tokens**, not verified extracted CSS
values.

  -----------------------------------------------------------------------
  Token                   Suggested value         Usage
  ----------------------- ----------------------- -----------------------
  `color-ink`             `#24231F`               Primary headings and
                                                  body text

  `color-paper`           `#F5F3EE`               Main warm background

  `color-white`           `#FFFFFF`               Image overlays and
                                                  high-contrast surfaces

  `color-stone`           `#D8D3C9`               Dividers, subtle
                                                  borders

  `color-muted`           `#77736B`               Secondary text and
                                                  metadata

  `color-accent`          `#A58B6A`               Very restrained warm
                                                  accent

  `color-dark`            `#191916`               Dark contrast sections
                                                  / footer
  -----------------------------------------------------------------------

**Usage rules** - Prefer warm off-white and natural neutrals over pure
white everywhere. - Use near-black for readable text rather than
absolute black. - Keep the accent color sparse: small labels, fine
details, or selected states. - Do not use gradients as a default surface
treatment. - Maintain strong text contrast, especially over photography.

## 4. Typography

The design uses an editorial hierarchy with prominent display headlines,
compact uppercase section labels, and readable supporting copy. Exact
font families are **not verified**.

**Recommended font pairing (implementation substitute):** - Display /
headings: `Cormorant Garamond`, `Georgia`, serif. - Body / UI:
`Manrope`, `Inter`, Arial, sans-serif.

If the live site's actual font files can be identified, use those
instead of these substitutes.

### Type scale (estimated)

  Role                  Desktop      Mobile Weight / treatment
  ----------------- ----------- ----------- ----------------------------
  Hero display        64--88 px   42--54 px Regular, tight line-height
  Section heading     42--56 px   32--40 px Regular / medium
  Card heading        22--30 px   20--24 px Medium
  Body lead           18--20 px   16--18 px Regular
  Body                15--17 px   14--16 px Regular
  Eyebrow / label     10--12 px   10--11 px Medium, uppercase, tracked
  Metadata            11--13 px   11--12 px Regular, muted

**Typography rules** - Use short, deliberate line lengths for large
headings. - Keep body copy comfortable to read; avoid overly wide text
columns. - Section labels should be small, uppercase, and
letter-spaced. - Use italic or serif contrast sparingly, only where it
supports the editorial voice. - Avoid using too many font weights.

## 5. Layout and spacing

The page is section-based and editorial, with wide imagery and clear
transitions between content groups.

**Suggested layout tokens (estimated):** - Main content max width:
`1440px`. - Wide desktop gutters: `5vw–7vw`. - Tablet gutters: `32px`. -
Mobile gutters: `20px`. - Desktop section spacing: `120–180px`. - Tablet
section spacing: `88–120px`. - Mobile section spacing: `64–88px`. - Grid
gap: `20–32px`. - Small component gap: `8–16px`.

**Grid guidance** - Use a 12-column desktop grid. - Use 6 columns on
tablet and 4 columns on mobile, or equivalent responsive CSS grid. -
Project imagery may span multiple columns. - Alternate image and text
placement to create visual rhythm. - Keep section headings aligned to a
consistent page grid. - Avoid making every section a centered card.

## 6. Image direction

Photography is a primary part of the brand identity.

**Image characteristics** - High-resolution architectural and interior
photography. - Natural daylight, soft shadows, and realistic material
textures. - Warm wood, stone, linen, plaster, metal, and tactile
finishes. - Balanced compositions with a clear focal point. - Neutral or
naturally occurring color palettes.

**Image treatment** - Prefer large rectangular crops over small
decorative thumbnails. - Use consistent aspect ratios within repeated
card groups. - Allow full-bleed or edge-to-edge images for high-impact
moments. - Use `object-fit: cover` and carefully selected
`object-position`. - Avoid heavy filters, artificial saturation, and
generic stock imagery. - Add meaningful alt text for content images.

**Suggested aspect ratios** - Hero: `16:9` or wider cinematic crop. -
Project cards: `4:5`, `3:2`, or `16:10`, depending on composition. -
Process imagery: `4:3`. - Small editorial thumbnails: `3:2`.

## 7. Component language

### Navigation

-   Minimal studio identity / wordmark.
-   Compact navigation links with generous horizontal spacing.
-   Clear primary contact or project-enquiry action.
-   Keep the header visually quiet so imagery and content remain
    dominant.
-   On mobile, use a simple menu trigger and a clear close state.

### Eyebrow labels

-   Small uppercase text.
-   Increased letter spacing.
-   Muted or accent color.
-   Used to introduce sections such as `WHAT WE DO`, `SELECTED WORK`,
    and `OUR PHILOSOPHY`.

### Buttons and text links

-   Use concise labels such as "View all work", "Learn more", and "Start
    a project".
-   Prefer understated text links, arrows, or restrained outlined/solid
    buttons.
-   Keep hover states subtle: color shift, underline, or small
    directional movement.
-   Provide visible keyboard focus states.
-   Avoid oversized pill buttons unless the live design clearly uses
    them.

### Service rows / cards

-   Numbered service labels.
-   Clear title and short description.
-   Supporting scope tags or categories.
-   A small "Learn more" action.
-   Keep the content hierarchy stronger than the card container.

### Project cards

-   Large image first.
-   Project name as the main title.
-   Location, area, and duration as secondary metadata where relevant.
-   Use consistent image behavior and hover transitions.
-   Make the entire card or a clear link area accessible.

### Testimonials

-   Prioritize the client statement.
-   Show client name and project / client role as supporting
    information.
-   Use restrained portrait or project imagery.
-   Keep quote typography readable and avoid decorative clutter.

### Process steps

-   Three-stage sequence:
    1.  Discovery & Consultation
    2.  Design & Development
    3.  Execution & Installation
-   Display step number, phase title, timeframe, description, and
    supporting image.
-   On desktop, use a horizontal or alternating editorial layout.
-   On mobile, stack steps vertically in chronological order.

### FAQ

-   Group questions under clear categories.
-   Use accessible accordion behavior.
-   Show a clear open/closed indicator.
-   Keep answer measure narrow enough for comfortable reading.

### Journal cards

-   Category, reading time, author, title, short excerpt, and image.
-   Use consistent card structure.
-   Prioritize readable titles and restrained metadata.

### CTA section

-   Use a strong, concise headline.
-   Add one sentence explaining the next step.
-   Provide one prominent enquiry action.
-   Use a high-quality interior image or a strong contrasting surface.

### Footer

-   Studio identity and short descriptor.
-   Contact information and location.
-   Main navigation and selected project links.
-   Newsletter signup.
-   Social links and legal links.
-   Maintain clear grouping and adequate spacing.

## 8. Page architecture

Recommended section order based on the observed homepage:

1.  **Hero / showreel**
    -   Full-width visual introduction.
    -   Location or studio context.
    -   Strong headline and concise positioning.
    -   Primary route into services or project enquiry.
2.  **Trust / introduction**
    -   Homeowner or client proof point.
    -   Short brand statement.
    -   Service highlights.
3.  **Studio introduction**
    -   Welcome statement.
    -   Editorial headline.
    -   Supporting image or visual feature.
4.  **Services**
    -   Residential Interiors.
    -   Commercial Spaces.
    -   Furniture Curation.
    -   Spatial Planning.
    -   Each with scope tags and a short description.
5.  **Philosophy / founder**
    -   Studio belief and design approach.
    -   Founder note and portrait.
    -   Short studio story.
6.  **Selected work**
    -   Project-led image grid or horizontal gallery.
    -   Project title and metadata.
7.  **Testimonials**
    -   Client quote, name, and project reference.
8.  **Studio statistics**
    -   Years, projects, satisfaction, or awards.
    -   Only publish metrics that are accurate and supportable.
9.  **Client stories / social proof**
    -   Additional testimonials or client imagery.
    -   Client / partner marks where available.
10. **How we work**
    -   Three phases with timeframes, copy, and imagery.
11. **FAQ**
    -   Grouped questions and accordion answers.
12. **Journal**
    -   Editorial articles and design insights.
    -   Newsletter subscription.
13. **Final CTA**
    -   Consultation / project enquiry message.
    -   Clear action button.
14. **Footer**
    -   Contact, navigation, projects, newsletter, social, legal.

## 9. Motion and interaction

Motion should feel calm and purposeful rather than attention-seeking.

**Recommended behavior** - Soft opacity and vertical reveal as sections
enter the viewport. - Subtle image scale on hover. - Small arrow or
underline movement on links. - Smooth accordion expansion. - Horizontal
drag / carousel interaction only where it improves project browsing. -
Respect `prefers-reduced-motion`. - Avoid long intro animations that
delay access to content.

**Suggested timing (implementation defaults, not measured from the
site):** - Hover: `180–250ms`. - Small UI transition: `200–300ms`. -
Section reveal: `500–800ms`. - Use gentle easing such as
`cubic-bezier(0.22, 1, 0.36, 1)`.

## 10. Responsive behavior

### Desktop: 1200px and above

-   Use wide editorial layouts and multi-column grids.
-   Allow large display typography and broad image compositions.
-   Keep content within a consistent max-width container.

### Tablet: 768px--1199px

-   Reduce outer gutters and heading sizes.
-   Collapse complex grids to two columns.
-   Simplify overlapping or layered compositions.
-   Keep image and text balance intact.

### Mobile: below 768px

-   Use a single-column reading flow.
-   Stack service and process content.
-   Reduce hero typography and section spacing.
-   Keep buttons and interactive targets comfortably tappable.
-   Prevent horizontal overflow.
-   Use mobile-specific image crops where necessary.
-   Keep navigation and enquiry action easy to reach.

## 11. Accessibility and implementation

-   Use semantic landmarks: `header`, `nav`, `main`, `section`, and
    `footer`.
-   Use one clear `h1` and a logical heading hierarchy.
-   Ensure keyboard access for menus, accordions, carousels, and links.
-   Include visible focus indicators.
-   Provide alt text for meaningful images; use empty alt text for
    decorative images.
-   Maintain WCAG AA contrast for text and controls.
-   Do not communicate state through color alone.
-   Use reduced-motion alternatives.
-   Optimize image sizes and lazy-load below-the-fold imagery.
-   Avoid layout shifts by reserving image dimensions.
-   Ensure forms have labels, validation feedback, and clear
    success/error states.

## 12. Suggested CSS custom properties

``` css
:root {
  /* Approximate palette — verify against the live site */
  --color-ink: #24231f;
  --color-paper: #f5f3ee;
  --color-white: #ffffff;
  --color-stone: #d8d3c9;
  --color-muted: #77736b;
  --color-accent: #a58b6a;
  --color-dark: #191916;

  /* Typography */
  --font-display: "Cormorant Garamond", Georgia, serif;
  --font-body: "Manrope", "Inter", Arial, sans-serif;

  /* Layout */
  --container-max: 1440px;
  --gutter-desktop: 6vw;
  --gutter-tablet: 32px;
  --gutter-mobile: 20px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  --space-32: 128px;

  /* Motion */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --duration-fast: 200ms;
  --duration-normal: 300ms;
}
```

## 13. Do / Don't

  -----------------------------------------------------------------------
  Do                                  Don't
  ----------------------------------- -----------------------------------
  Use generous whitespace             Pack every section tightly

  Lead with strong interior           Depend on decorative UI to create
  photography                         impact

  Use warm, restrained neutrals       Add bright colors without purpose

  Build a clear editorial type        Use many unrelated font styles
  hierarchy                           

  Keep interactions subtle            Animate every element

  Use consistent image crops          Mix random image proportions in one
                                      grid

  Make content easy to scan           Use long, dense text blocks

  Preserve mobile readability         Simply shrink the desktop layout
  -----------------------------------------------------------------------

## 14. Fidelity notes

This document is a **design reconstruction** from the public-facing
website, not an exported original Framer design specification.

The following details require direct inspection of the original Framer
project or browser-computed styles for exact fidelity: - Exact font
families and font files. - Exact HEX / RGB color values. - Exact
spacing, container widths, and breakpoints. - Exact border radii,
shadows, and stroke widths. - Exact animation triggers, easing, and
durations. - Exact component variants and CMS data structure.

When implementing, treat the visual direction and component architecture
as the reference, and tune the estimated tokens against the live website
screenshots at desktop, tablet, and mobile widths.
