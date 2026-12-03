# DESIGN.md --- Pong Sade Kalideres

## 1. Identity

**Product:** Company profile website for Pong Sade Kalideres, a
restaurant.

**Positioning:** A modern, warm, and appetizing digital storefront that
introduces the restaurant, highlights its signature dishes, and makes it
easy for visitors to explore the menu and contact or visit the
restaurant.

**Brand feeling** - Warm, welcoming, and full of character. - Modern and
polished without feeling overly formal. - Food-focused, appetizing, and
memorable. - Confident in its signature dishes and dining experience.

**Primary audience:** People discovering the restaurant, customers
checking the menu before visiting, families or groups considering a
meal, and customers looking for food recommendations.

**Primary website goals** 1. Make the restaurant identity and food
offering clear immediately. 2. Showcase signature dishes and menu
categories through strong photography. 3. Communicate what makes Pong
Sade distinctive. 4. Help visitors find practical information and take
action.

**Experience principle:** Let the food do the talking. Use concise copy,
large appetizing photography, clear menu hierarchy, and visible calls to
action. Avoid turning the website into a long corporate brochure.

------------------------------------------------------------------------

## 2. Visual Direction

Use the supplied restaurant landing-page reference as the visual
benchmark: - Deep, rich dark sections create contrast and brand
presence. - Warm cream sections provide breathing room and make food
photography stand out. - Yellow and red-orange accents create appetite
appeal and draw attention to important actions. - Large food imagery,
rounded menu cards, compact labels, and clear section transitions create
an editorial restaurant experience. - Alternate dark and light sections
to establish rhythm across the page.

The reference is a direction for visual quality and layout, not a
template to copy literally. Adapt the visual language to Pong Sade's own
identity, menu, photography, and logo.

### Logo color alignment

The original Pong Sade logo file was not attached in this task.
Therefore, the palette below is a **provisional visual direction**,
inspired by the supplied reference. Before implementation, sample the
actual logo and map its dominant brand color to the primary brand token.
Keep the warm neutral foundation and use accent colors selectively.

## 3. Palette

### Provisional palette

  -----------------------------------------------------------------------
  Token                   Color                   Usage
  ----------------------- ----------------------- -----------------------
  `brand-primary`         `#123F31`               Primary dark sections,
                                                  navigation, footer,
                                                  strong brand surfaces

  `brand-primary-soft`    `#1D5945`               Hover states, subtle
                                                  dark gradients,
                                                  secondary dark surfaces

  `surface-cream`         `#F7F0DE`               Main light background
                                                  and spacious content
                                                  sections

  `surface-white`         `#FFFCF4`               Menu cards, content
                                                  cards, forms

  `accent-gold`           `#F4BD16`               Small labels,
                                                  highlights, badges, key
                                                  numbers

  `accent-tomato`         `#D83D25`               Primary CTA,
                                                  promotional highlights,
                                                  important notices

  `text-primary`          `#173B30`               Main text on light
                                                  backgrounds

  `text-secondary`        `#6E746A`               Supporting descriptions
                                                  and metadata

  `text-inverse`          `#FFF9EA`               Text on dark
                                                  backgrounds

  `border-soft`           `#E6DDC8`               Subtle borders and
                                                  separators
  -----------------------------------------------------------------------

### Color rules

-   Use the real logo's dominant color as `brand-primary` if it differs
    from the provisional green.
-   Keep cream and off-white as the main light surfaces to maintain
    warmth.
-   Use gold for emphasis, not as a large background everywhere.
-   Reserve tomato red for high-priority actions and selected
    promotional moments.
-   Maintain readable contrast; never place small text directly over
    busy food photography without a solid or gradient overlay.
-   Avoid using every accent color in one component.

------------------------------------------------------------------------

## 4. Typography

**Font family:** Plus Jakarta Sans.

Use one font family throughout the website. Create hierarchy through
weight, size, and spacing rather than introducing another typeface.

  Role                       Style
  -------------------------- ----------------------------------------
  Display / Hero             Bold or ExtraBold, compact line-height
  Section heading            Bold, clear and expressive
  Card title                 SemiBold or Bold
  Body                       Regular, comfortable line-height
  Label / Eyebrow            Bold, uppercase or short title case
  Price / Important number   Bold, tabular numerals where available

### Typography rules

-   Keep headlines short, expressive, and easy to scan.
-   Use large display headings for the hero and major section
    introductions.
-   Keep descriptions concise, ideally one or two short sentences.
-   Make menu names and prices easy to identify at a glance.
-   Avoid excessive uppercase text and overly tight letter spacing.
-   Use consistent heading scales across desktop and mobile.

------------------------------------------------------------------------

## 5. Layout & Density

**Density:** Medium-low. Informative but spacious.

-   Use a centered content container with consistent horizontal margins.
-   Let major food photography occupy generous space.
-   Use clear section spacing to separate different content groups.
-   Keep menu cards compact enough to compare, but not so dense that
    food imagery and descriptions become difficult to read.
-   Use responsive grids: multiple columns on desktop, fewer columns on
    tablet, and a single-column or horizontal-scroll pattern on mobile
    where appropriate.
-   Keep important actions visible without repeating the same CTA in
    every section.

**Suggested desktop behavior** - Wide hero composition with a strong
food image. - Three- or four-column menu grid depending on card
content. - Balanced two-column layouts for story, signature, or
restaurant-highlight sections. - Full-width dark or accent sections for
important promotional content.

**Suggested mobile behavior** - Stack hero content with the most
appetizing image near the top. - Use two-column menu cards only when the
content remains readable; otherwise use a single column. - Keep
navigation compact and CTA touch targets comfortable. - Avoid oversized
decorative elements that push menu content too far down.

------------------------------------------------------------------------

## 6. Components

### Navbar

-   Clean and compact, with the logo clearly visible.
-   Navigation items should be limited to the most useful destinations.
-   Use a solid or lightly translucent surface depending on the hero
    background.
-   Include one prominent action such as **Lihat Menu** or **Hubungi
    Kami**.
-   Mobile navigation should remain simple and easy to operate.

### Hero

-   Lead with a memorable restaurant statement and a strong food
    photograph.
-   Use a short eyebrow label to introduce the restaurant or its
    specialty.
-   Headline should communicate the restaurant's distinctive food
    experience.
-   Include one primary CTA, such as **Lihat Menu**, and an optional
    secondary CTA, such as **Lokasi Kami**.
-   Use a dark brand surface or warm cream background with strong image
    contrast.
-   Do not place too much text over the hero image.

### Restaurant Highlights

-   Show a small set of meaningful highlights: signature cuisine, dining
    experience, location, or other confirmed strengths.
-   Use simple icon-and-text or number cards.
-   Only display factual claims that have been confirmed by the
    restaurant.

### Menu Categories

-   Use circular or rounded food thumbnails, category names, and
    optional short descriptions.
-   Categories should be recognizable at a glance.
-   Make category navigation easy to use on mobile.
-   Use real menu photography wherever possible.

### Signature Menu / Best Sellers

-   Treat this as one of the most important sections.
-   Use large food images with consistent image ratios.
-   Each card may contain menu name, short description, price, and a
    small badge such as **Favorit** or **Signature** when confirmed.
-   Keep the card background clean and use subtle borders or shadows.
-   Do not invent menu names, prices, ingredients, or popularity labels.

### Menu Card

-   Image first, followed by menu name and concise description.
-   Price should be visually clear and consistently positioned.
-   Use a subtle hover lift or image zoom, not an exaggerated animation.
-   Ensure the whole card remains readable on smaller screens.

### Restaurant Story / Signature Experience

-   Use an editorial split layout: large food or restaurant image paired
    with a concise story.
-   Highlight the restaurant's real differentiator, preparation style,
    ingredients, heritage, or dining atmosphere only when verified.
-   Avoid generic claims that could describe any restaurant.

### Packages / Group Dining

-   Use distinct cards for family, group, or event packages only if
    these offerings exist.
-   Make package names, inclusions, and prices easy to compare.
-   Use one highlighted package at most; do not make every card visually
    compete.

### Testimonials

-   Use restrained quote cards with customer name or source only when
    permission and source details are available.
-   Keep testimonials concise.
-   Do not create fabricated customer reviews or ratings.

### Location & Contact

-   Present the full address, operating hours, contact details, and map
    link when confirmed.
-   Use a clear information hierarchy.
-   Make phone or WhatsApp actions easy to tap on mobile.

### CTA

-   Use a strong, high-contrast section near the end of the page.
-   Example actions: **Lihat Menu**, **Hubungi Kami**, or **Kunjungi
    Pong Sade**.
-   Use direct, friendly wording and avoid multiple competing buttons.

### Footer

-   Include logo, a short restaurant description, navigation, address,
    operating hours, and social links.
-   Keep the footer visually strong but not overly dense.
-   Use the primary brand color as the main footer surface.

------------------------------------------------------------------------

## 7. Imagery & Food Photography

Photography is a core part of the visual identity.

-   Prioritize real Pong Sade food, restaurant, and dining photographs.
-   Use appetizing close-ups with visible texture, natural light, and
    thoughtful composition.
-   Keep image treatment consistent across menu cards.
-   Use wide landscape images for hero and story sections; use square or
    portrait crops for menu cards where suitable.
-   Avoid generic stock food imagery when actual restaurant photography
    is available.
-   Do not use AI-generated food imagery as a substitute for real menu
    photography if accuracy of the dish matters.
-   Add subtle overlays only when needed for text legibility.
-   Keep image corners consistent with the card system.

------------------------------------------------------------------------

## 8. Motion & Interaction

Motion should make the website feel polished and responsive without
distracting from the food.

-   Use subtle fade-up and short-distance reveal for section entrances.
-   Add a restrained image zoom on menu-card hover.
-   Use smooth transitions for buttons, navigation, and category
    selection.
-   Keep hover feedback clear and quick.
-   Avoid excessive parallax, bouncing elements, continuous animation,
    or complex transitions that slow down access to the menu.
-   Respect reduced-motion preferences.
-   Prioritize performance, especially on mobile and image-heavy
    sections.

------------------------------------------------------------------------

## 9. Design Dials

  ------------------------------------------------------------------------
  Dial                                         Level Direction
  --------------------- ---------------------------- ---------------------
  **ENERGY**                                 **2/3** Lively and
                                                     appetizing, with
                                                     confident contrast
                                                     and expressive food
                                                     imagery

  **RHYTHM**                                 **2/3** Alternating dark and
                                                     light sections,
                                                     varied image
                                                     compositions,
                                                     consistent spacing

  **MOTION**                                 **1/3** Subtle transitions
                                                     and
                                                     micro-interactions;
                                                     motion supports the
                                                     content, never
                                                     competes with it
  ------------------------------------------------------------------------

------------------------------------------------------------------------

## 10. Content & UX Principles

-   Lead with the restaurant's real identity and strongest menu
    offering.
-   Make menu discovery one of the easiest tasks on the website.
-   Keep copy concise, specific, and warm.
-   Use Indonesian as the primary language unless a bilingual website is
    requested.
-   Prioritize practical information: menu, price, location, operating
    hours, and contact.
-   Use only verified restaurant information.
-   Label sample content clearly during development.
-   Avoid unsupported claims such as awards, years of experience,
    customer counts, or bestseller status.
-   Make all primary actions accessible by keyboard and touch.
-   Maintain sufficient color contrast and meaningful image alt text.

------------------------------------------------------------------------

## 11. Suggested Homepage Content Order

1.  Navbar
2.  Hero & primary CTA
3.  Restaurant highlights / key differentiators
4.  Menu categories
5.  Signature menu / best sellers
6.  Restaurant story and specialties
7.  Packages or group dining (if available)
8.  Testimonials (if available)
9.  Location, hours, and contact
10. Final CTA
11. Footer

This order is a recommendation and can be adjusted to match the
restaurant's actual content and business priorities.

------------------------------------------------------------------------

## 12. Implementation Notes

-   Build reusable components for menu cards, category items, highlight
    cards, and CTA sections.
-   Use consistent spacing, radius, image ratios, and typography tokens.
-   Optimize images using responsive sizes and modern formats such as
    WebP or AVIF.
-   Lazy-load below-the-fold imagery.
-   Avoid autoplay video as a default hero background.
-   Ensure menu content remains accessible even if animations or
    external embeds fail.
-   Confirm the final palette against the actual Pong Sade logo before
    implementation.
