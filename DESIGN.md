---
name: OP17 · Calibre 17
description: Oleh Plotnytskyi's record shown as a fine Swiss watch, made with precision and honours instead of volume.
colors:
  dial-paper: "#fbfbf9"
  case-white: "#ffffff"
  titanium-950: "#17191b"
  titanium-900: "#24272a"
  titanium-700: "#3b4045"
  titanium-500: "#656c72"
  titanium-300: "#b4b9bd"
  titanium-100: "#e3e5e7"
  gold: "#c39a45"
  gold-hi: "#e3c27a"
  gold-ink: "#7f611f"
  flame: "#ff3b1f"
  flame-amber: "#ffb000"
  paper-on-dark: "#eceeef"
  ink-on-dark: "#c4c8cb"
  error: "#a3261a"
typography:
  display:
    fontFamily: "Forum, Times New Roman, serif"
    fontSize: "clamp(48px, 6.4vw, 96px)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Forum, Times New Roman, serif"
    fontSize: "clamp(40px, 5.2vw, 72px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Forum, Times New Roman, serif"
    fontSize: "clamp(30px, 3vw, 42px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Forum, Times New Roman, serif"
    fontSize: "clamp(56px, 6vw, 84px)"
    fontWeight: 400
    lineHeight: 0.9
    fontFeature: "tnum, lnum"
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
rounded:
  plate: "4px"
  field: "14px"
  panel: "20px"
  pill: "999px"
spacing:
  gutter: "max(5vw, 20px)"
  container: "1280px"
  row: "22px"
  section-sm: "clamp(48px, 7vw, 96px)"
  section: "clamp(72px, 10vw, 140px)"
  column-gap: "clamp(32px, 6vw, 96px)"
components:
  button-ink:
    backgroundColor: "{colors.titanium-950}"
    textColor: "{colors.case-white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-ink-hover:
    backgroundColor: "{colors.titanium-700}"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.titanium-900}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-gold:
    backgroundColor: "transparent"
    textColor: "{colors.gold-ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-gold-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.titanium-950}"
  language-toggle-active:
    backgroundColor: "{colors.titanium-950}"
    textColor: "{colors.case-white}"
    rounded: "{rounded.pill}"
    height: "32px"
  input:
    backgroundColor: "{colors.case-white}"
    textColor: "{colors.titanium-950}"
    rounded: "{rounded.field}"
    padding: "13px 14px"
    height: "48px"
  catalogue-plate:
    backgroundColor: "transparent"
    textColor: "{colors.titanium-950}"
    padding: "20px 0 8px"
  gallery-control:
    backgroundColor: "{colors.case-white}"
    textColor: "{colors.titanium-900}"
    rounded: "{rounded.pill}"
    size: "48px"
---

# Design System: OP17 · Calibre 17

## Overview

**Creative North Star: "The Calibre 17 Catalogue"**

The site reads like a haute-horlogerie catalogue for a single movement. The player is the calibre; his seasons are hour numerals, his trophies are engraved around a chapter ring, and his body is listed like a spec sheet. Greatness is shown as precision: dial-paper white, brushed titanium for structure and type, gold reserved for what was won, and one flame-coloured second hand that never stops sweeping.

Density is calm and editorial. Sections breathe on a tall vertical rhythm, content sits in hairline-ruled rows instead of boxes, and the one dark chapter (Perugia) is where the flame ignites. Motion is mechanical: hands step into place with a slight overshoot, the second hand sweeps linearly, and nothing bounces for decoration.

This world replaces the old dark "Ukrainian Thunder" look (giant condensed name, dark hero, stats strip), which is the confirmed anti-reference. The legacy `components/*.tsx` that still serve other pages are not part of this system.

**Key Characteristics:**
- Light dial-paper ground with a titanium grey ramp for all structure and text.
- Gold is the honours metal: indices, trophy numerals, the "17", and the interaction accent.
- Engraved serif display (Forum) over a clean grotesk (Onest); both carry Cyrillic.
- Hairline catalogue plates (2px titanium top rule, 1px light bottom rule) instead of cards.
- The titanium-bezel Dial is the signature component and recurs at three scales.
- One dark chapter per page, and the flame lives only there and on the second hand.

## Colors

A cool titanium monochrome on warm-white paper, with gold as the only chromatic metal and a flame pair kept in reserve.

### Primary
- **Honours Gold** (`gold`): the metal of achievement. Dial hour indices, the centre cap of every dial, focus outlines, nav hover underline, input caret, and the Partnerships outline button. Ornament and hairline use only; see the Gold Ink Rule for text.
- **Gold Ink** (`gold-ink`): gold that has to be read. Outline-button label, the active season year, the current trophy name under the seasons dial, the dual-time readouts. Holds 5.6:1 on dial paper.
- **Polished Gold** (`gold-hi`): gold on the dark chapter only (the Perugia figure numeral) and the text-selection highlight.

### Secondary
- **Block Devils Flame** (`flame`) and **Flame Amber** (`flame-amber`): the Perugia motif. Drawn as a two-stop gradient (amber at the base, red at the tip) on the dial second hand, the Perugia flame mark and the Perugia ignition glow. Never a fill, a button, or text.

### Neutral
- **Dial Paper** (`dial-paper`): page ground everywhere except the dark chapter.
- **Case White** (`case-white`): the alternate band ground (Honours, Gallery), input fields, the dial aperture surround and date window.
- **Titanium 950** (`titanium-950`): headings, primary button, active language pill, the dark chapter's ground.
- **Titanium 900** (`titanium-900`): default body ink, the 2px top rule of catalogue plates, the hour hand.
- **Titanium 700** (`titanium-700`): running paragraphs, nav links, primary-button hover.
- **Titanium 500** (`titanium-500`): secondary text, spec labels, years, captions, the second line of the hero headline.
- **Titanium 300** (`titanium-300`): outline-button and field borders, plate bottom rules, dotted spec leaders.
- **Titanium 100** (`titanium-100`): every 1px hairline: list rows, header and footer edges, band edges.
- **Paper on Dark** (`paper-on-dark`) and **Ink on Dark** (`ink-on-dark`): primary and running text inside the dark chapter.
- **Error Red** (`error`): form validation messages only.

### Named Rules
**The Honours Metal Rule.** Gold marks what was won, what is selected, and where the hand points. It never fills a surface or a section.

**The Gold Ink Rule.** Bright `gold` measures 2.5:1 on dial paper; it is an ornament tone. Any gold that carries words or numbers a reader needs is set in `gold-ink` on light grounds and `gold-hi` on the dark chapter. Display-size gold (the wordmark and hero "17", honours register numerals) uses `gold-large` #9a7629, 4.1:1 on paper.

**The Flame Band Rule.** The Perugia flame pattern (`components/calibre/FlameBand.tsx`) is jagged flame tongues traced as six stacked colour contours (#ffd200, #ff3b1f, #18b85a, #1e6bff, #ff3fa4, #22c7e8) inside a titanium-950 body, after the pattern on Perugia's shorts. It is the one place the page uses colour beyond gold and titanium. Use it only as a full-bleed band at a threshold: the hero's foot, the base of the Block Devils chapter (rising in when the chapter comes into view), and the top of the footer. Never behind text, never as a card fill, and never more than once per screen.

**The One Flame Rule.** The flame appears as the dial's second hand and as the Flame Band (below). Nowhere else: no flame icons, glows or flame-coloured text.

## Typography

**Display Font:** Forum (with Times New Roman, serif), self-hosted via @fontsource, weight 400 only.
**Body Font:** Onest (with system-ui, sans-serif), self-hosted, weights 400 / 500 / 600.

**Character:** Forum is an engraved, inscriptional serif that makes numerals look cut into a case back; Onest is a quiet geometric grotesk that handles spec rows, forms and running copy in EN, UK and IT without competing.

### Hierarchy
- **Display** (Forum 400, clamp(48px → 96px), 0.98): the hero name. Its second line steps down to `titanium-500` with the "17" in gold.
- **Headline** (Forum 400, clamp(40px → 72px), 1.02): section titles. The dark chapter title runs larger (clamp(56px → 96px), 0.95).
- **Title** (Forum 400, clamp(30px → 42px), 1.05): season entries; register and zone titles use 24–34px on the same face.
- **Numeral** (Forum 400, clamp(56px → 84px), 0.9, tabular lining figures): honours counts, the 112px Perugia figure, the 48px season year, the case-back values (22px). Every number on the page carries tabular lining figures.
- **Body** (Onest 400, 17px, 1.6): running text, held to 46–62ch.
- **Lede** (Onest 400, 18px): hero lede (36ch) and section intros (46ch) in `titanium-500` / `titanium-700`.
- **Label** (Onest 500, 13–16px): buttons (16px), nav (15px), language pills (13px), field labels and captions (14px). Sentence case; no tracking, no uppercase.

### Named Rules
**The Engraved Numeral Rule.** Numbers are the proof, so they get the display face: counts, years, heights, scores and clock readouts are set in Forum with tabular lining figures, never in the text face's bold.

**The Single Weight Rule.** Forum is used at 400 only. Hierarchy comes from size and titanium tone, never from faux bold.

## Layout

A centred 1280px container with a fluid gutter (max(5vw, 20px)). Sections stack on a tall rhythm: most use clamp(72px, 10vw, 140px) top and bottom; utility bands (shop, gallery) run shorter. Two-column compositions use asymmetric 5:7 or 7:5 (and 6:5 on the dark chapter) splits with a clamp(32px, 6vw, 96px) gap; the dial always takes the larger share in the hero.

Bands alternate between dial paper and case white, separated by 1px `titanium-100` edges, with exactly one full-bleed dark band. The gallery strip breaks the container and bleeds to the viewport edge, then re-aligns its first image to the container from 1360px up.

Responsive behaviour: at 1000px the inline nav collapses into a "Menu" pill and a drawer of large Forum links on hairlines. At 860px every two-column split stacks; the hero dial moves above the headline at up to 460px wide; the seasons dial shrinks to a 132px sticky strip under the header beside the current year and trophy. At 760px the honours register drops to one column.

The header is sticky at 68px with a 94% paper tint and backdrop blur; anchored sections clear it with a 76px scroll margin.

## Elevation & Depth

Flat. Depth comes from tone and line: the paper/white band alternation, the 2px-over-1px catalogue rule pair, and the brushed titanium gradient on the dial bezel. There are no card shadows anywhere in the world.

### Shadow Vocabulary
- **Field focus halo** (`box-shadow: 0 0 0 3px rgba(195, 154, 69, .25)`): form fields on focus, paired with a gold border.
- **Flame glow** (`filter: drop-shadow(0 8px 24px rgba(255, 59, 31, .55))`): the Perugia flame mark only.
- **Photo credit legibility** (`text-shadow: 0 1px 3px rgba(0, 0, 0, .6)`): credits set over photography.

### Named Rules
**The Flat Plate Rule.** Surfaces are flat at rest and stay flat on hover. Separation is a hairline or a ground change, never a lift.

## Shapes

Mostly square-edged and ruled. Photographs carry a barely-there 4px radius; the dark chapter's portrait adds a 1px light outline set 8px off the edge, like a crystal over a dial. Interactive controls are full pills (buttons, the language switch, round gallery arrows); form fields use a softer 14px; the form's success panel is the one bordered box (20px, gold line). Circles belong to the dial: bezel, aperture, centre cap, and a pill-shaped date window. Spec rows join label and value with a dotted leader.

## Components

### Buttons
Quiet, tactile pills; they click down by 1px.
- **Shape:** full pill (999px), 48px minimum height, 22px side padding, Onest 500 16px.
- **Ink (primary):** `titanium-950` fill, white label; hover lightens to `titanium-700`.
- **Line (secondary):** transparent with a `titanium-300` border and `titanium-900` label; hover darkens the border to `titanium-900`.
- **Gold (honours/partnership action):** transparent with a `gold` border and `gold-ink` label; hover fills gold with a `titanium-950` label.
- **Hover / Focus:** 0.25s colour transitions on the house ease; focus-visible is a 2px gold outline offset 3px. Disabled drops to 55% opacity.
- A hero carries at most one of each: ink, line, gold, in that order.

### Language Switch
A 1px `titanium-100` pill holding EN / UA / IT pills (38×32px, Onest 500 13px, `titanium-500`); the pressed one fills `titanium-950` with white text.

### Catalogue Plates / Containers
The world's container is a plate, not a card.
- **Plate:** a 2px `titanium-900` top rule and a 1px `titanium-300` bottom rule, no fill, no radius, no side borders. Used for the spec sheet, the dual-time zones, the shop band, and the family quote.
- **Rows inside plates and lists:** 1px `titanium-100` top rules with 10–28px vertical padding.
- **Spec row:** label in `titanium-500`, a dotted `titanium-300` leader filling the gap, value right-aligned in `titanium-950` 500 with tabular figures.

### Honours Register
A two-column ruled list. Each row: an oversized Forum count (spanning two lines) beside the trophy name in Forum and its years in `titanium-500` Onest. Counts are `aria-hidden` and repeated in screen-reader text.

### Inputs / Fields
- **Style:** case-white fill, 1px `titanium-300` border, 14px radius, 13px 14px padding, 48px minimum height, Onest 16px; labels sit above in Onest 500 14px `titanium-700`. Selects use a drawn chevron; textareas start at 150px.
- **Focus:** border turns `gold` with the gold focus halo; the caret is gold.
- **Error:** message in `error` at 14px beneath the field.

### Navigation
Onest 15px `titanium-700` links; on hover the text darkens and a 1px gold underline draws in from the left (0.3s). The wordmark is "OP" in Forum `titanium-950` with "17" in gold. Under 1000px: a line-style "Menu" pill opens a drawer of 26px Forum links on hairlines.

### The Dial (signature component)
A 620-unit SVG watch: 16px brushed-titanium bezel (linear gradient through light and mid greys), a softly radial white face, 60 ticks (gold 4px at the fives, grey hairlines between), optional honours text set around a chapter ring, twelve season years as Forum hour numerals (the active one in gold ink), an optional circular photo aperture, titanium hour and minute hands drawn over the aperture, the flame second hand, an optional pill date window, and a gold centre cap.
- **Hero scale:** up to 640px, with the photo aperture and the honours ring.
- **Seasons scale:** up to 460px (132px on mobile), sticky; the hour hand steps to the active season as the list scrolls and the year shows in the date window, with the trophy named beneath.
- **Dual-time scale:** 150px (104px on mobile) without numerals, showing live Kyiv and Rome time.
- **Motion:** the hands move on a mechanical overshoot curve (`cubic-bezier(0.3, 1.3, 0.6, 1)`, 0.9s); the second hand sweeps one turn per 30s, linear. All of it stops under reduced motion.

### Dark Chapter
One full-bleed `titanium-950` band per page. A flame-coloured radial glow rises from the bottom-left as the band enters view (1.6s clip reveal, once). Text runs in `paper-on-dark` / `ink-on-dark`; the key figure is a 112px Forum numeral in `gold-hi`; dividers are 14% white hairlines.

### Gallery Strip
A horizontal scroll-snap row of photographs at a shared height (clamp(260px, 42vw, 460px)), each with a 14px `titanium-500` caption. Controlled by two 48px round outline arrows (drawn SVG chevrons) and the arrow keys.

## Do's and Don'ts

### Do:
- **Do** build containers as catalogue plates: 2px `titanium-900` over, 1px `titanium-300` under, no fill.
- **Do** set every number in Forum with tabular lining figures.
- **Do** keep gold to honours, indices, the "17", and interaction cues; set readable gold in `gold-ink` (light) or `gold-hi` (dark).
- **Do** reuse the Dial at its three scales instead of inventing new clock or chart graphics.
- **Do** move hands and selection states on the mechanical overshoot curve, and sweep continuous motion linearly.
- **Do** alternate dial paper and case white bands with 1px `titanium-100` edges.
- **Do** credit photography on the image.

### Don't:
- **Don't** return to the old dark "Ukrainian Thunder" hero: dark ground, giant condensed name, stats strip.
- **Don't** put content in rounded, shadowed cards; the Flat Plate Rule holds.
- **Don't** use the flame colours outside the second hand and the single dark chapter, and don't add a second dark band.
- **Don't** set words or numerals a reader needs in bright `gold`, at any size; it measures 2.5:1 on paper, below even the large-text floor.
- **Don't** add small uppercase eyebrow labels above section titles; titles stand alone with an optional lede.
- **Don't** set Forum in bold or use a condensed display face.
- **Don't** invent sponsors, quotes or figures to fill a plate.
