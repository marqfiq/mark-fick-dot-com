---
name: Mark Fick
description: A personal homepage drawn as one topographic survey map sheet.
colors:
  paper: "#f3f5ee"
  ink: "#1b1e19"
  ink-soft: "#4a5146"
  contour: "#b07a45"
  contour-index: "#8f5a2b"
  wood: "#d1e5ba"
  wood-deep: "#b9d79c"
  water: "#bcdcf0"
  water-ink: "#24689f"
  survey: "#c3352a"
  survey-deep: "#9e271e"
  revision: "#a3317f"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.01em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "clamp(2.1rem, 4.2vw, 3.4rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.005em"
    fontVariation: "\"wdth\" 112"
  place:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "1.6rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Spectral, Georgia, serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "lnum"
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.3
  label-caps:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.08em"
    fontVariation: "\"wdth\" 125"
  hydrography:
    fontFamily: "Spectral, Georgia, serif"
    fontWeight: 400
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  hairline: "2px"
spacing:
  sheet-pad: "clamp(14px, 2.2vw, 30px)"
  section-top: "clamp(64px, 9vw, 120px)"
  container: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.survey}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.hairline}"
    padding: "13px 20px"
  button-primary-hover:
    backgroundColor: "{colors.survey-deep}"
    textColor: "#ffffff"
  link-water:
    textColor: "{colors.water-ink}"
    typography: "{typography.label}"
  map-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "28px 32px 18px"
  inset-panel:
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(24px, 3.4vw, 40px)"
  summit-panel:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "clamp(28px, 4vw, 52px)"
  readout:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "6px 12px"
---

# Design System: Mark Fick

Scope: this system covers the homepage (`/`) only, scoped under the `.topo` root in `src/app/home.css`. `/consulting` still uses the older dark identity in `src/app/globals.css` and has not been migrated; do not apply these tokens there until it is redesigned on purpose.

## Overview

**Creative North Star: "The Survey Quad"**

The page is a single printed topographic map sheet in the tradition of a Cascades survey quadrangle: cool map paper, a black neat line with corner coordinates and graticule ticks, woodland tint fields, brown contour linework, blue hydrography, a portrait pinned at an ink benchmark, and a magenta elevation readout. Every surface below the hero continues the sheet: sections open on a ruled neat line, projects sit in a gazetteer, experience runs as a route log, the toolkit is a legend, and the consulting offer is a framed map inset.

Map conventions are the vocabulary, and each color carries the meaning it carries on a real quad. Red is the route and the one action; blue is water and links; magenta is elevation; brown is terrain. Density is moderate and editorial, with long Spectral reading lines set against wide Archivo caps for labels and title blocks. Motion is cartographic and restrained: contours draw in once on load, and the contour at the cursor's elevation lights up across the sheet.

**Key Characteristics:**
- Cool map-paper ground with ink neat lines; square corners everywhere except a 2px hairline on the action button and focus ring.
- Map color semantics: survey red for route and primary action, water blue for links, magenta for elevation readings, brown for contours.
- Two-face pairing: wide Archivo caps for title blocks and labels, Spectral roman for place names and reading, Spectral italic for water.
- Double neat-line frames (a ring of paper between two ink rules) mark the sheet, the toolkit legend and the inset.
- One generated terrain, drawn not photographed; the only photograph is the portrait pinned at the benchmark.

## Colors

A printed survey palette: a near-white paper with a green cast, black ink, and a set of map inks that each keep one cartographic job.

### Primary
- **Survey Red** (`survey`): the nav hover underline, the route-log line and markers, the focus ring, and the single primary action ("Connect on LinkedIn"). White text on it.
- **Survey Red Deep** (`survey-deep`): hover state of the primary button, and the tint of its soft colored shadow.

### Secondary
- **Hydrography Blue** (`water-ink`): text links, URLs, lake shorelines and italic water names. On the woodland field it is darkened locally for contrast (see Named Rules).
- **Lake Tint** (`water`): lake fills, and mixed 45% into paper as the consulting inset ground.

### Tertiary
- **Revision Magenta** (`revision`): the elevation value in the readout. Never a fill, never a button.
- **Trace spectrum** (`TRACE_COLORS` in `src/components/topo/tracer.ts`): the one deliberate exception to the map key. Each contour the cursor reaches lights in the next color of a cycling rainbow (red, orange, yellow, green, teal, blue, indigo, violet) and keeps that color while it fades over 1.6s. Used only for the contour trace.
- **Woodland Green** (`wood`): vegetation tint fields on the map and the ground of the current-summit (RetroFlow) panel.
- **Woodland Deep** (`wood-deep`): text selection.

### Neutral
- **Map Paper** (`paper`): page ground, every panel ground, casings and halos behind map labels.
- **Plate Ink** (`ink`): text, neat lines, frame borders, rules, benchmark.
- **Faded Ink** (`ink-soft`): roles, intros, secondary copy.
- **Contour Brown** (`contour`): ordinary contour lines and the scrollbar thumb.
- **Index Contour Brown** (`contour-index`): heavier index contours and the uppercase toolkit terms.

### Named Rules
**The Map Key Rule.** Every color keeps the job a survey quad gives it. Red means route or the one action, blue means water or a link, magenta means elevation. A new element takes the color of its map meaning or stays in ink.

**The One Red Action Rule.** Survey red fills exactly one control per view: the LinkedIn button. Secondary actions are blue underlined links.

**The Ground-Checked Link Rule.** Blue on woodland green falls to 4.4:1, so links on a wood ground darken locally (`#1d4f7b`) and wood-ground notes use a deep green (`#2f4a22`). These are contrast corrections scoped to that panel, not palette tokens.

## Typography

**Display Font:** Archivo, variable width axis (with system-ui, sans-serif)
**Body Font:** Spectral (with Georgia, serif)

**Character:** The pairing is how a map sets type. Wide grotesque caps carry title blocks, legends and labels. A roman serif carries place names and long reading. Water names are in spaced italic.

### Hierarchy
- **Display** (Archivo 800, width 125, uppercase, clamp(2.5rem, 4.6vw, 4.4rem), line-height 0.92): the name in the hero title block only. The same wide caps at 15px form the wordmark.
- **Headline** (Spectral 500, clamp(2.1rem, 4.2vw, 3.4rem), 1.05, -0.02em): section titles, balanced wrap. The closing "Say hello." scales the same face to clamp(3rem, 8vw, 6rem) at 0.95.
- **Title** (Archivo 700, width 112, 1.45rem, 1.2): project names in the gazetteer; 1.15rem small variant; clamp(1.8rem, 3vw, 2.4rem) inside the summit panel.
- **Place** (Spectral 500, 1.6rem, 1.15): organization names in the route log, like settlement names on a sheet. The inset title uses the same face at clamp(1.5rem, 2.6vw, 2rem).
- **Body** (Spectral 400, 18px, 1.6; 17px under 768px): reading copy, lining numerals, 52–64ch measure. Section intros are Spectral italic 1.15rem in faded ink.
- **Label** (Archivo 500–600, 13–16px): nav, roles, years, readout, coordinates, link text, button text. Numbers in labels use tabular figures.
- **Label Caps** (Archivo 700, width 125, 12px, uppercase, 0.08em): legend titles and toolkit terms, as printed on a map legend.
- **Hydrography** (Spectral italic, 0.12em tracking, water blue): water names on the map only.

### Named Rules
**The Map Lettering Rule.** Sans for what labels the sheet (titles, legends, data, controls), serif for what is named or read (places, prose), italic serif only for water.

**The Width Axis Rule.** Width 125 is for caps (name, wordmark, legend titles); width 112 is for mixed-case titles. Do not stretch body text.

## Layout

The hero is a full-viewport sheet: `max(640px, 100dvh − 64px − sheet pad)` tall, inset by the sheet pad (clamp(14px, 2.2vw, 30px)), framed by the neat line. Panels float on the map at the corners, as on a real quad: the title block bottom-left (min(560px, 46%) wide), the legend top-right (250px), and the contour readout top-left. Corner coordinates sit flush in the frame corners; graticule ticks run every 120px along all four edges.

Below the sheet, content runs in a single 1120px column with section top padding clamp(64px, 9vw, 120px). Each section opens with a ruled neat line (a 1.5px ink rule with ticks every 96px), then a headline and italic intro. Gazetteer entries alternate text and figure in a 1fr / 1.05fr grid with 56px gutters, separated by 25%-ink hairlines. The route log is a three-column grid (150px years, 40px route line, text). The toolkit splits 1fr / 1.5fr.

Responsive: at 1100px the legend drops. Under 768px the sheet switches to a taller sheet (aspect 400/360) that is a closer crop of the same desktop terrain around the photo, not separate ground; a phone on its side (touch, landscape, under 500px tall) keeps the wide sheet. Everything 768px and wider, tablets included, keeps the desktop layout with the title block floating on the map. In the stacked layouts the title block un-floats and sits under the map behind an ink rule (under 768px the wordmark also hides and the nav centers), bottom corner coordinates hide, all two-column grids collapse to one, and the route log moves its line to a 28px left rail.

## Elevation & Depth

Depth is mostly printed: panels separate from the map by paper ground and ink borders, and framing is done with double neat lines (box-shadow rings of paper then ink), not lift. A few soft, low-opacity ink shadows suggest paper laid on paper.

### Shadow Vocabulary
- **Neat line, outer** (`box-shadow: 0 0 0 5px paper, 0 0 0 6px ink`): the hero sheet frame.
- **Neat line, inner** (`box-shadow: inset 0 0 0 4px paper, inset 0 0 0 5px ink`; 5px/6px on the inset): the toolkit legend and the consulting inset.
- **Laid sheet** (`box-shadow: 0 10px 30px -18px rgb(27 30 25 / 0.45)`): the hero title block resting on the map.
- **Figure** (`box-shadow: 0 14px 30px -20px rgb(27 30 25 / 0.5)`, hover `0 22px 40px -22px rgb(27 30 25 / 0.55)` with a 3px lift): project screenshots.
- **Action** (`box-shadow: 0 6px 16px -8px rgb(158 39 30 / 0.7)`, hover `0 10px 22px -10px rgb(158 39 30 / 0.8)`): the primary button only.

### Named Rules
**The Printed Depth Rule.** Frame with neat lines and paper halos; shadows stay soft, diffuse and ink-tinted, never offset hard edges.

## Shapes

Square. Panels, frames, figures and rules have 0 radius and 1–1.5px ink borders. The only rounding is a 2px hairline on the primary button and the focus ring, and the route-log dots. Map symbols carry the form language: a filled ink triangle for the benchmark and summit, red dots ringed in paper and a dashed red line in the route log. Map labels sit on a 4px paper halo (stroke painted under the fill) so they read over linework.

## Components

### Buttons
Survey red, square-shouldered, used once per view.
- **Shape:** near-square (2px).
- **Primary:** survey red ground, white Archivo 600 16px, 13px 20px padding, 10px gap to a drawn arrow.
- **Hover / Focus:** ground deepens to survey-deep and the red shadow grows; the arrow slides 4px right on an expo-out 0.35s; active presses down 1px. Focus is the shared 2px survey-red outline at 3px offset.
- **Secondary:** there is no secondary button; secondary actions are water-blue links.

### Links
- **Style:** water-blue Archivo 500 15px, 1px underline at 4px offset; hover thickens to 2px. A strong variant (600) carries the drawn arrow.
- **URLs:** Archivo 14px water blue under project titles.

### Navigation
- **Style:** set in the top sheet margin: wide-caps wordmark left, Archivo 500 15px links right with clamp(14px, 2.6vw, 32px) gaps.
- **Hover:** a 2px survey-red underline draws in from the left (0.35s expo-out).
- **Mobile:** wordmark hides, links center at 14px.

### Map panels (title block, legend, readout)
- **Corner Style:** square.
- **Background:** paper over the map.
- **Border:** 1.5px ink (title block) or 1px ink (legend, readout).
- **Internal Padding:** 28px 32px 18px (title block), 14px 18px 16px (legend), 6px 12px (readout).
- The title block holds name, role, lede and the action; no colophon, no stamped date.

### Section rule
A 1.5px ink rule with graticule ticks every 96px opens every section below the sheet. It is the system's section divider.

### Summit panel
The current project sits on a woodland-green field with a 1.5px ink border, faint brown contour rings (repeating radial gradient), and a filled summit triangle beside its title.

### Route log
An ordered list of where Mark has worked, drawn in the map's route language. The hero map carries no route; this is the only place the route language appears. A dashed 2.5px survey-red line joins 14px red waypoint dots ringed in paper; the first (current) stop is an ink benchmark triangle. Each entry is lettered the way the map labels its waypoints: organization in Archivo 700 at wdth 112 (1.5rem) followed by its years in tabular Archivo 500, faded ink. Roles sit below in Archivo 600, detail in faded ink. Several roles at one organization share one waypoint.

### Map inset
A framed box (1.5px ink plus inner neat line) on lake tint mixed 45% into paper. Used for content that is related but separate, as a map inset is.

### Topo sheet (signature)
The generated map: woodland tint fields, unnamed lakes with blue shorelines, 0.9px contour lines and 1.8px index contours, and the portrait on a paper mat with the "BM Today / You are here" benchmark at its corner. No route or waypoints: the map is atmosphere and the title block makes the point. On load each contour draws in (2.2s expo-out, staggered 45ms), skipped under reduced motion. Hovering or tapping lights the contour at that elevation across the whole sheet in the next trace-spectrum color, at the line's own weight (color changes, never thickness), and reports the elevation in the readout.

## Do's and Don'ts

### Do:
- **Do** give every new element the color of its map meaning: red for route or the single action, blue for links and water, magenta for elevation, brown for terrain, otherwise ink.
- **Do** open each section below the sheet with the ticked neat-line rule, a Spectral headline and an italic intro.
- **Do** frame grouped content with ink borders and double neat lines rather than cards with radius.
- **Do** set labels, data and controls in Archivo, names and prose in Spectral, and water names in spaced Spectral italic.
- **Do** halo map labels in paper (4px stroke under fill) so they read over linework.
- **Do** honor reduced motion: contours appear drawn, with no animation.

### Don't:
- **Don't** fill more than one control per view with survey red.
- **Don't** round panels, frames or figures; radius stops at the 2px button and focus ring.
- **Don't** use hard offset shadows; depth is neat lines and soft ink-tinted shadows.
- **Don't** set water-blue text on the woodland field without the local darker link color.
- **Don't** use stock imagery or decorative illustration; the terrain is generated and the portrait is the only photograph.
- **Don't** apply this system to `/consulting` until that page is deliberately migrated.
