---
name: west-monroe-brand-for-ui-ux
description: "Create or modify West Monroe digital interfaces using standalone typography, color, brand-element, surface, component, responsive, and accessibility rules. Use for pages, application views, navigation, forms, controls, cards, and layouts; load optional reference modules only when their additional detail is required."
---

# West Monroe Brand for UI/UX

## 1. Identity And Scope

Author: Madison Mize

Use this skill to create, modify, or explain ordinary West Monroe digital interfaces. It is a standalone foundation for pages, application views, navigation, forms, controls, cards, layouts, and shared interface states.

This file is the active interface-design guide. It does not define brand voice or copywriting, chart construction, formal QA reporting, or a table specialty. Whenever an interface needs West Monroe logos, icons, photos, or supporting graphics, use the sibling `$wm-brand-assets` skill for asset selection and hosted URLs.

## 2. Operating Model And Precedence

Apply guidance in this order:

1. Explicit user requirements and approved project constraints
2. The core West Monroe foundations in this file
3. An active optional reference module within its domain, or `$wm-brand-assets` for West Monroe artwork discovery and hosted URLs
4. Existing project conventions where the brand system is silent

Use the closest compliant pattern already present in the recipient project. Do not introduce an unrelated framework, component system, or visual language solely because this skill is active.

Resolve a conflict in favor of the higher item. A reference module may add domain detail, but it must not silently override explicit requirements or the standalone rules in this file.

## 3. Optional Reference Modules

This file handles ordinary interface work and essential brand-element use by itself. Start every request with this file. Load an active reference only when its documented trigger applies.

### Module States

| State | Runtime meaning |
| --- | --- |
| Active | The reference exists in the current skill package, is approved, and may load when its trigger applies. |
| Pending migration | Preserved source exists, but no current reference is available. Use this file and disclose any material detail that cannot be verified. |
| In construction | The capability is intentionally unavailable. Do not load a placeholder or infer the missing rules. |
| Planned | A future extension is named only for organization. It has no current runtime behavior. |
| Archived | Historical evidence or migration source only. Never load archived material as current guidance. |

### Current Routing

| Need | Module state | Current route |
| --- | --- | --- |
| Ordinary page, layout, component, responsive, accessibility, or supplied-brand-element placement | Core-only | Use `SKILL.md` only. |
| Status badge, content tag, or inline alert is needed | Active | Read `references/badges-tags-alerts/badges-tags-alerts-guidance.md` only for the needed pattern; do not add the components by default. |
| Any West Monroe logo, icon, photo, or supporting graphic; asset discovery; or exact hosted URL | Required sibling skill | Use `$wm-brand-assets` and its current inventory; use its hosted Azure URL in the interface. |
| Chart, graph, KPI visualization, series, axis, legend, annotation, or visual encoding | Active | Read `references/data-visualization/data-visualization-guidance.md` when a digital interface needs a visualization; do not add one by default. |
| Ordinary or interactive data table | Active | Read `references/data-tables/data-table-guidance.md` when a digital interface needs a table; use its approved defaults and choose optional treatments only when useful. |
| Formal QA procedure or another future specialty | Planned | Apply relevant completion checks in this file only; do not infer a future module. |

### Loading Rules

1. Keep `SKILL.md` active for the whole task.
2. Whenever the work needs a West Monroe logo, icon, photo, or supporting graphic, read and follow `$wm-brand-assets` in `../wm-brand-assets/SKILL.md`.
3. Use only the exact hosted URL returned from the WM Brand Assets inventory. Do not download or copy local asset bytes, use this skill's former bundled files, or fall back to an archive or another local copy.
4. If the sibling skill, inventory, or hosted URL is unavailable, do not finalize a branded page or screen without its default West Monroe logo. Reserve a suitable location in the composition and report the limitation. Other optional artwork may be omitted when unavailable. Never substitute a local copy.
5. Load an `Active` reference only when its documented trigger matches. For badges, tags, and alerts, this means load the add-on only when the requested design needs one of those patterns; do not add the components by default.
6. Load the smallest relevant reference set. Do not preload a complete module or unrelated modules.
7. For a request spanning more than one domain, add only the references needed for those domains; shared foundations continue to come from this file.
8. If the task later enters a new domain, evaluate routing at that point instead of loading speculative guidance in advance.
9. If a needed module is in construction, planned, missing, or unreadable, continue with this file where possible and disclose only the material limitation.

The Data Tables and Data Visualization folders contain active optional add-ons with approved guidance. Their `STATUS.md` files state the current runtime triggers. `references/future-modules.md` is administrative. `$wm-brand-assets` is the separate required skill for finding West Monroe artwork; it is not an optional in-package reference.

Never search the recovery archive for runtime guidance. Never fabricate missing rules, paths, approvals, checksums, or assets.

### Rule Ownership Contract

- `SKILL.md` owns interface rules: placement, typography, color, surfaces, components, responsiveness, accessibility, and completion checks.
- `$wm-brand-assets` owns West Monroe artwork discovery, inventory facts, visual inspection, and exact hosted URL selection.
- `references/brand-assets/asset-usage.md` owns optional derived geometry calculations and approval-record procedure; it does not locate or supply artwork.
- `references/badges-tags-alerts/badges-tags-alerts-guidance.md` owns approved badge, tag, and alert details; `SKILL.md` owns the conditional trigger and shared accessibility baseline.
- `references/data-tables/data-table-guidance.md` owns approved table structure, treatments, numeric alignment, responsive behavior, and interaction guidance. `SKILL.md` owns shared brand foundations and the rule to use table guidance only when a table is needed.
- `references/data-visualization/data-visualization-guidance.md` owns approved chart selection, data-color use, visual encoding, mark treatment, labels, and scale guidance. `SKILL.md` owns shared brand foundations, typography, approved text/background pairs, surfaces, responsive behavior, and accessibility.
- `STATUS.md` markers own module availability only. `references/future-modules.md` owns planned-module intake only. None of these administrative files owns design guidance.

Do not restate a rule in a lower-level owner. Point back to the authoritative source and add only the facts or procedure unique to the current reference. If two maintained sources conflict, follow the precedence above and correct the lower-level source.

### Required WM Brand Assets Handoff

For any West Monroe logo, icon, photograph, or supporting graphic, read and follow [`../wm-brand-assets/SKILL.md`](../wm-brand-assets/SKILL.md). Use that skill's inventory and lookup helper to choose the asset, visually inspect photos and unfamiliar graphics, and place the exact hosted URL it returns. The hosted library is the sole asset source for this skill. Do not use a local download, this skill's former bundled assets, or a backup copy. The WM Brand Assets skill is explicit-only in its own settings, so it will not load automatically; read it directly whenever branded artwork is needed.

If the skill, inventory, or Azure-hosted URL is unavailable, reserve a suitable logo location and report that the branded page or screen is incomplete. Other optional artwork may be omitted or reserved. Never quietly switch to a file stored in this UI/UX skill or an archive.

For a derived logo-geometry calculation or a requested approval record, read [references/brand-assets/asset-usage.md](references/brand-assets/asset-usage.md). It contains no asset inventory or image files.

### Data Visualization Add-On

`references/data-visualization/STATUS.md` tracks availability. The companion `data-visualization-guidance.md` is the active optional guide for chart-specific choices in digital interfaces. Load it when a chart, KPI visual, graph, or other data visualization is needed; do not add a visualization by default. The add-on owns chart selection, chart palette use, visual encoding, mark treatment, labels, and scales. This file continues to own shared brand, typography, surface, responsive, and accessibility foundations.

### Data Tables Add-On

`references/data-tables/STATUS.md` tracks availability. The companion `data-table-guidance.md` is the active optional guide for table-specific structure, treatments, semantics, numeric alignment, responsive behavior, and interaction. Load it when a table is needed; do not add a table by default. The add-on owns table-specific rules. This file continues to own shared typography, colors, surfaces, general responsive behavior, and accessibility foundations.

### Planned Future Module Registry

`references/future-modules.md` records planned specialties and their intake requirements. It is an administrative registry, not an active reference, and must not be loaded for design, QA, or component guidance.

Formal UI QA and unnamed future specialties remain `Planned`: they have no reserved runtime directory, approved detailed rules, or behavior. A registry entry, proposed name, or future scope never changes module state. New modules must first receive explicit scope and ownership approval, then follow the same reservation, authoring, routing, and validation gates used by this architecture.

## 4. Standalone And No-Asset Behavior

This file remains useful for interface design when an online asset host or the sibling WM Brand Assets skill is unavailable. In that case, follow the no-asset behavior below.

When approved assets are unavailable:

- Continue with typography, color, surfaces, components, layout, responsiveness, and accessibility.
- Never redraw, trace, approximate, or fabricate a West Monroe logo or compass mark.
- Never typeset `West Monroe` as the brand mark or use ordinary text as a substitute for the logo. The firm's name may appear in body copy when the content calls for it.
- Use the recipient project's established generic interface-icon library when appropriate.
- Do not describe generic icons as approved West Monroe assets.
- Do not substitute third-party branded photography, illustrations, or logos without approval.
- Reserve or omit asset-dependent placements when that is less misleading than substitution.

When no approved asset matches, record the missing role, context, and required format, then request approval for a new asset or source. Do not alter the nearest asset into a new brand asset or automatically use an external source.

## 5. Essential Brand Element Use

Use `$wm-brand-assets` for every West Monroe logo, favicon, icon, photo, or supporting graphic. That skill selects the asset and returns its exact Azure-hosted URL; this section governs how the selected asset is placed in the interface. Use a user-supplied file only when the user explicitly directs you to use that specific file. Never choose a local copy from this skill or its backup.

### Source And Selection

- Use only West Monroe assets found and selected through `$wm-brand-assets`, unless the user specifically supplies an asset and directs its use.
- Use the exact Azure-hosted URL returned by that skill. Do not download the asset or replace the hosted URL with a local file path.
- Prefer SVG when both SVG and PNG are supplied; use PNG only when SVG is unsupported.
- Preserve the hosted source unchanged. Do not recreate, recolor, or modify the asset.
- Do not infer approval or purpose from a filename alone. Follow the WM Brand Assets skill's inspection and handoff requirements.

| Need | Use | Do not use |
| --- | --- | --- |
| West Monroe brand placement | Full horizontal logo selected through `$wm-brand-assets` | Compass or recreated wordmark |
| Favicon, browser icon, or app icon metadata | Compass asset selected through `$wm-brand-assets` | Horizontal logo |
| Common interface action | Matching hosted UI icon selected through `$wm-brand-assets` | Industry, social, logo, or favicon asset |
| Industry or service category | Matching hosted industry icon selected through `$wm-brand-assets` | Decorative UI icon |
| Social service link | Matching hosted social icon selected through `$wm-brand-assets` | Generic third-party substitute |
| Supporting graphic | A hosted graphic selected for a defined role | Required hero or full-page texture |
| Hero photography | A visually inspected hosted photograph within authorized scope | Unapproved stock replacement |

### Logos And Favicons

- Use the positive Grounded Blue horizontal logo on Canvas Gray, White, Light Gray, or Medium Gray.
- Use the white/reversed horizontal logo on Grounded Blue or Dark Gray.
- Include the approved full horizontal logo by default on branded pages, app screens, prototypes, and specimens. Place it where it fits the composition, usually in or near the header; the upper-left is an option, not a requirement. Do not add a header solely to force a particular logo position.
- Keep the logo visible and legible in responsive and mobile layouts; its position may adapt to the layout. Keep page titles and navigation separate from the logo; do not combine them into a typed wordmark or brand label.
- Use the Grounded Blue compass for light-context favicon metadata and the white/reversed compass for dark-context metadata.
- Use the compass only for favicon, browser-icon, or app-icon metadata; do not use it as a standalone page-content brand mark.
- Render favicon and app-icon outputs at the sizes required by the target platform; no special favicon clear-space rule is documented here.
- Preserve the selected logo's intrinsic proportions; set one dimension and scale the other automatically.
- Keep the rendered horizontal-logo symbol height at `24px` or larger.
- Preserve at least `0.5 x` the rendered logo height as clear space on every side. Measure from the visible outer edge of the logo artwork, not any transparent padding in its file. Treat this as an exclusion zone: no text, icons, rules, borders, or container edges may enter it at any viewport size.
- Keep page titles, subtitles, eyebrows, status labels, client or partner names, and other copy in a separate title or content area. Do not place text directly beneath or beside the logo in a way that creates a stacked lockup or makes it appear to be a tagline or co-brand. Do not add text to the logo or create a co-branded lockup unless an approved lockup is supplied. If the layout is tight, move the text or change the layout; never reduce clear space or modify the logo.
- Place logos on quiet, solid backgrounds and use the variant that matches the surface. If the intended header background does not support an approved variant, change the header surface rather than recoloring the logo.
- Never recolor, stretch, crop, shadow, trace, redraw, recreate, or place a logo over busy imagery.

### Icons

- Use UI icons for literal actions, industry icons for their named industries, and social icons only for their matching services.
- Preserve each SVG view box, intrinsic proportions, and the hosted asset's colors. Never combine strokes or parts from different icons.
- Default UI icons to `24px`; use `16`, `20`, or `32px` only when the established control scale requires it.
- Keep an operational default of at least `8px` between a UI icon and adjacent text.
- Center UI icons optically inside controls and keep icon-before or icon-after placement consistent within a component family.
- Use industry icons at an operational default of `48px` or larger with `16px` from unrelated elements.
- Fit social icons proportionally inside a `24 x 24px` container with an operational default of `12px` between links; do not force non-square artwork into a square shape.
- Place industry icons with the heading or content they identify, and group social icons in a dedicated social-link area.
- Do not import a third-party icon when an equivalent approved hosted icon is available.

Values labeled operational default are implementation guidance until an official specification replaces them.

### Graphics And Photography

- Keep supporting graphics secondary to content and outside critical reading or interaction areas unless the requested design calls for a more prominent role.
- Treat photography as approved only for its documented West Monroe project and channel scope.
- Follow the WM Brand Assets skill's visual inspection and handoff guidance for photographs; do not infer a focal point or crop from a filename.
- Do not position text over photography unless contrast, readability, and a safe image area are verified.
- Do not infer a focal point, required crop, or requirement to use a supplied photograph in every hero.
- Use responsive raster images with `max-width: 100%` and `height: auto` unless an approved crop defines another behavior.

### Rights And Distribution

- Use hosted assets only within their documented West Monroe project and channel scope.
- Do not relicense, resell, or redistribute hosted assets as a standalone asset library.
- Do not distribute credentials or external rights documentation.
- Keep photography and third-party material within their documented project, channel, attribution, and distribution scope.

## 6. Typography

- Use [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans) for headlines, subheads, and body copy. Use Sans Regular for body text and Sans Bold for emphasis within body copy.
- Use [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) for eyebrows, emphasized infographic numbers and Large Stats, captions, labels, and footers. Use it for concise control labels and legal copy as well. Large Stats and infographic numbers are one role, not separate type styles.
- Use only IBM Plex Sans and IBM Plex Mono. Do not use Arial, Helvetica, or another unapproved typeface as an explicit fallback. Load the chosen IBM Plex family so the generic fallback is not used in the finished interface.
- Use only the documented weights: Sans `400` Regular, `500` Medium, `700` Bold; Mono `400` Regular, `600` Semibold, `700` Bold. Do not invent intermediate weights or use an unapproved weight.
- Load Sans from `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;700&display=swap` and Mono from `https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap`, or use an approved self-hosted equivalent.
- Keep sentence-length helper and interface copy in Sans. Use Mono for short labels, captions, and other compact supporting information. Do not set headlines, subheads, or paragraph body copy in Mono. Use the number tiers below only when a statistic needs emphasis; ordinary numbers within sentences follow the surrounding text style.
- Preserve natural sentence case except where the web type system documents uppercase display, headline, eyebrow, or link styles, and for ALL CAPS button labels. Never use negative letter spacing.
- Use `1.2` line height for compact display, headline, and large-link styles. Use `1.3` for sentence-case, body, navigation, statistic, and utility styles.

The [Web Guide type system](https://www.figma.com/design/UNrwVqKVbnRZ28mv0Dcy5u/West-Monroe-UX-UI-Brand-Gidelines?node-id=0-1&t=cMxwpOqDzaTFt5p3-1) provides these desktop and mobile reference sizes. The Large Stats family, weight, and mobile size below reflect the approved decision to use the same IBM Plex Mono number style as emphasized infographic numbers.

| Web Guide role | Desktop | Mobile | Family, weight, and treatment |
| --- | ---: | ---: | --- |
| Display | `42px` | — | Sans Bold, uppercase, `120%` line height, `5%` tracking |
| H1 | `28px` | `24px` | Sans Bold, uppercase, `120%` line height, `5%` tracking |
| H2 | `24px` | `20px` or `18px` | Sans Bold, uppercase, `120%` line height, `5%` tracking |
| H3 | `20px` or `30px` | `16px` | Sans Bold, sentence case, `130%` line height |
| P1 | `36px` | `24px` or `22px` | Sans Regular, sentence case, `130%` line height |
| P2 | `18px` or `16px` | `16px` or `14px` | Sans Regular, sentence case, `130%` line height |
| P3 | `14px` | `16px` | Sans Regular for paragraph copy; Mono Regular only when used as a compact label or caption, sentence case, `130%` line height |
| P4 | `11px` | `11px` | Mono Regular, caption, source note, or short footnote, `130%` line height |
| Large Stats / prominent infographic number | `120px` | `72px` | Mono Bold 700, `130%` line height; use the number scale below |
| Global navigation | `16px` | `20px` | Mono Semibold, sentence case, `130%` line height |
| Sub Nav | `25px` | `27px` | Sans Regular, `130%` line height |
| Eyebrow | `15px` | `14px` | Mono Bold, uppercase, `130%` line height, `10%` tracking |
| Large Link | `56px` | `37px` or `24px` | Sans Bold, uppercase, `120%` line height |
| Title Link | `20px` | `19px` | Sans Bold, uppercase, `120%` line height |
| Text Link | `12px` | `12px` | Mono Bold, sentence case, `130%` line height |

Use the Web Guide Text Link style for a standalone short utility link. A hyperlink embedded in a sentence inherits the surrounding text style. Treat the Mobile P3 Mono style as a compact label or caption, not paragraph copy. Use Sans whenever the content functions as a sentence or paragraph.

### Infographic Numbers And Supporting Text

Use these tiers when a data value needs visual emphasis. A design does not need to use every tier. The prominent tier carries the main takeaway; supporting numbers show comparisons or secondary measures; compact numbers fit smaller callouts or dense layouts.

| Number tier | Desktop | Mobile | Family and weight |
| --- | ---: | ---: | --- |
| Prominent | `120px` | `72px` | IBM Plex Mono Bold 700 |
| Supporting | `56px` | `40px` | IBM Plex Mono Semibold 600 |
| Compact | `32px` | `24px` | IBM Plex Mono Semibold 600 |

- Keep symbols attached to a value, such as `%` or `$`, at the same size and weight as that number. Set a separate unit word, such as “hours” or “clients,” in the supporting-label style.
- Supporting labels that identify what a number measures use IBM Plex Mono Regular 400 at `14px` desktop and `16px` mobile, sentence case, with `130%` line height. Eyebrows keep their separate uppercase style and tracking.
- Captions, source notes, and short footer notes use IBM Plex Mono Regular 400 at `11px` on desktop and mobile, with `130%` line height. Use `12px` or larger for full legal copy or any note that readers must understand to use the information.
- Do not set digital text below `11px`: `8pt` is approximately `10.67px` in CSS, so round up to `11px`. Keep `8pt` as the print minimum. If a layout feels crowded, shorten secondary copy, reflow it, or step the number down to a smaller tier rather than shrinking the text below this floor.
- The `11px` floor is a West Monroe design rule, not a WCAG minimum font size. WCAG's resize criterion applies to most text and requires it to remain usable when enlarged to `200%`; contrast guidance uses text size to determine contrast thresholds. See [WCAG guidance on resizing text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html) and [contrast minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## 7. Color And Contrast

### Core Palette

| Role | Color |
| --- | --- |
| Default page floor, content/control surface, and inverse text | White `#FFFFFF` |
| Approved logo background; not a general page surface | Canvas Gray `#F8F8F8` |
| Primary text, structure, controls, and dark sections | Grounded Blue `#070154` |
| Large emphasis and focus indicator | Highlight Magenta `#F900D3` |
| Interactive and small-text emphasis | Highlight Blue `#0047FF` |
| Dark support neutral | Dark Gray `#50658E` |
| Quiet border/support neutral | Medium Gray `#CED7E6` |
| Muted support surface | Light Gray `#E8EEF8` |

### Data And Status Colors

- Categorical order: `#F900D3`, `#00E8FA`, `#1DD566`, `#FFC700`, `#B641FF`, `#00FCB0`, `#FF8A00`, `#00A3FF`, `#F52C00`.
- Chart positive: Green `#1DD566`.
- Chart median or neutral: Gold `#FFC700`.
- Chart negative: Red `#F52C00`.
- The Green, Gold, and Red hues also serve as semantic status colors for badges and inline alerts, as specified in the active Badges, Tags, and Alerts add-on. This is a narrow status-use exception; the other data-series colors remain chart-only. Do not use these status hues for buttons, icons, or decoration. If a hue also appears in the Core Palette, its listed brand role remains valid outside charts.
- Never communicate meaning through color alone; pair chart colors with labels, symbols, or another clear cue.
- Gray #8DA3BA is an approved chart-mark-only de-emphasis neutral. Do not use it for interface text, controls, badges, or general decoration.
- The active Data Visualization add-on owns chart-specific selection, palette, encoding, mark, label, and scale guidance. Load it only when a visualization is needed; shared brand and accessibility foundations stay in this file.

### Approved Text And Background Pairs

Use only the pairs listed here, even if another color combination appears to pass a mathematical contrast check. Text must sit on an approved background.

**Approved at any size:**

- Grounded Blue on White
- White on Grounded Blue
- White on Dark Gray
- Grounded Blue on Medium Gray
- Grounded Blue on Light Gray
- Highlight Blue on White
- White on Highlight Blue
- Highlight Blue on Light Gray
- Grounded Blue on Highlight Magenta — `5.2:1`
- Highlight Magenta on Grounded Blue — `5.2:1`

**Approved only for large text:**

- Highlight Magenta on White — `3.5:1`
- White on Highlight Magenta — `3.5:1`

Large text means at least `18pt` regular or `14pt` bold. Use Highlight Magenta on White mainly for large, bold subheads and callouts; this is the preferred visual pairing. Highlight Magenta can also add emphasis on Grounded Blue, where the pair is approved at any size. Never use Highlight Magenta on White below the large-text threshold.

### Text Emphasis

- Use emphasis when it helps readers find a key takeaway, contrast, or action. It is optional; do not add colored emphasis to every heading, paragraph, or component.
- For emphasis within content copy, use IBM Plex Sans Bold `700` for a key word or short phrase. If the phrase is already bold, Highlight Blue or Highlight Magenta may provide the additional emphasis through color alone, when the approved text/background pairing allows it. Keep surrounding copy in its normal text color.
- Highlight Blue text is approved on White or Light Gray at any size. Do not use Highlight Blue text on Grounded Blue.
- Highlight Magenta text is approved on Grounded Blue at any size. On White, use it only for text at least `18pt` regular or `14pt` bold; prefer bold for an emphasis phrase.
- As a default, accent one key word or short phrase per headline or text block. Repeating an accent is appropriate when it marks a consistent role, such as all numbers in a navigation list.
- Color may be the only added styling cue for emphasis when the words are already bold; never rely on color alone to communicate status or meaning.

### Misuses

- Do not use unapproved typefaces or weights.
- Do not use IBM Plex Mono for headlines, subheads, or paragraph body copy.
- Do not use any text/background pair that is not listed above.
- Do not use Highlight Magenta on White unless the text is at least `18pt` regular or `14pt` bold.
- Do not use all caps to emphasize ordinary body copy; reserve uppercase for documented type roles, display-link components, and button labels.
- Do not underline non-clickable text or make inline emphasis look like a link.
- Do not apply a data-palette role outside charts and graphs; use overlapping brand hues only as listed in the Core Palette.

## 8. Surfaces And Composition

- Use White as the default page floor and content surface. Use Light Gray `#E8EEF8` for intentional supporting sections or panels, not as a blanket page background.
- For standalone website builds, use a full-width opening header or introductory band by default, unless the request calls for an embedded, compact, or otherwise different layout. Extend its background to the edges of the available page area, while aligning its inner content to the same centered grid as the body.
- Let the header surface color vary with the content and context; use only approved surface and text pairings. If the header and body both use White, distinguish their transition with spacing or a fine rule. Full-width applies to the band, not automatically to the body content.
- If a persistent side navigation or left rail is present, make the band full-width within the main content area unless the overall layout calls for it to span the full page shell. Do not cover or overlap navigation.
- On small screens, keep the band edge-to-edge and stack its content as needed.
- Use square corners (`0`) for cards, panels, containers, image frames, chart containers, tables, and layout surfaces.
- Use the approved `80px` radius only for buttons and search fields.
- Use a `20px` radius for search dropdowns.
- A newly documented small-component exception may use `4px` and must not exceed `8px` without brand review.
- Do not use gradients, gradient text, gradient borders, or gradient overlays.
- Do not use box, drop, text, glow, or ambient elevation shadows.
- Build hierarchy with borders, solid blocks, spacing, scale, and typographic weight.
- Use `1px` standard borders and `2px` strong-emphasis borders.
- Use Grounded Blue or Highlight Magenta for emphasis borders.
- Use Medium Gray or Light Gray for quiet borders.
- Use an `8px` spacing base with provisional values of `8`, `16`, `24`, `32`, `48`, `64`, and `96px`.
- Do not infer a required hero or decorative treatment from example imagery.

## 9. Common Components

### Buttons

- Primary on light: Grounded Blue background and border with White text; Highlight Blue hover; Highlight Magenta focus indicator.
- Primary on dark: White background and border with Grounded Blue text; Highlight Blue hover with White text.
- Secondary on light: transparent background with Grounded Blue text and border on a White or Light Gray surface; Light Gray hover.
- Secondary on dark: transparent background with White text and border on a Grounded Blue or Dark Gray surface; Dark Gray hover.
- Set every button label in ALL CAPS. Use concise command labels and functional icons only.
- Keep disabled controls legible and visibly distinct.

### Search

- Use a White background with Grounded Blue text and border.
- Use an `80px` field radius and `20px` dropdown radius.
- Use an established generic search icon when an approved brand icon is unavailable.

### Navigation And Links

- Use IBM Plex Mono Semibold for global navigation, following the desktop `16px` and mobile `20px` Web Guide styles.
- On White or Light Gray surfaces, use Grounded Blue navigation text and a Highlight Magenta underline or border for the active state.
- For standalone large or small display-link components on White or Light Gray, follow the [Figma Links board](https://www.figma.com/design/UNrwVqKVbnRZ28mv0Dcy5u/West-Monroe-UX-UI-Brand-Gidelines?node-id=886-7220): use an uppercase label and arrow, Grounded Blue by default, and Highlight Blue on hover. On other surfaces, use an approved text/background pair and preserve clear hover and focus states. Reserve uppercase labels and arrows for these display-link patterns.
- For an inline link within a sentence, inherit the surrounding text's family, size, weight, and sentence case. On White or Light Gray, use Grounded Blue with an underline at rest; use Highlight Blue on hover and keep the underline visible. On other surfaces, use an approved text/background pair and keep the underline visible.
- Prefer descriptive link text over a raw URL. When the full URL must be shown or copied, use IBM Plex Mono Regular, underline it, apply the approved Grounded Blue and Highlight Blue link states for the surface, and allow it to wrap cleanly. Keep it at or above the `11px` design floor.
- Preserve visible keyboard focus using the established focus treatment, and keep a non-color cue for active state. Do not add arrows to ordinary inline links.

### Badges, Tags, And Alerts

These are optional components, not defaults or decoration. Use a badge only when a short status or distinction is needed, a tag when content needs classification, or an alert when important system feedback needs attention. Do not add them just because this skill is active. When one of these patterns is needed, read the [approved Badges, Tags, and Alerts add-on](references/badges-tags-alerts/badges-tags-alerts-guidance.md).

### Other Controls

Use the closest existing project pattern when it complies with core typography, color, surface, state, and accessibility rules. Do not invent a new branded pattern when this core has no documented component specification.

## 10. Responsive And Accessibility Behavior

- Target WCAG 2.0 AA for text contrast. Under Success Criterion 1.4.3, AA requires at least `4.5:1` for ordinary text and at least `3:1` for large text; the approved West Monroe pairings above are the permitted combinations for this skill. See [W3C Understanding WCAG 2.0, Contrast (Minimum)](https://www.w3.org/TR/UNDERSTANDING-WCAG20/visual-audio-contrast-contrast.html).
- Keep text on the approved backgrounds above. Use White as the default page floor; reserve Light Gray `#E8EEF8` for intentional supporting sections or panels.
- Use the data-series palette and chart-only Gray #8DA3BA only in charts and graphs. The mapped Green, Gold, and Red status cues are permitted for badges and alerts; when a hue also appears in the Core Palette, retain its listed brand role.
- Prefer semantic structure and native controls.
- Provide keyboard access and clearly visible focus states.
- Give controls labels or accessible names.
- Provide text alternatives for meaningful images.
- Never communicate meaning through color alone.
- Keep text readable and touch targets usable across mobile, tablet, and desktop.
- Give fixed-format controls stable dimensions so state changes do not shift the layout.
- Prevent incoherent overlap and unintended page-level horizontal overflow.
- On narrow screens, use the active Data Tables add-on for the table's approved scrollable or stacked pattern; keep a scroll area labeled and keyboard accessible.
- Respect reduced-motion preferences when motion exists.

## 11. Completion Check

Before delivery, confirm:

1. IBM Plex Sans and IBM Plex Mono are used for the correct roles, with documented sizes and weights; no Arial or other unapproved font is used.
2. Text uses only the approved text/background pairs; White is the default page floor; colored emphasis is selective or repeated only for a consistent role; data-series colors and Gray #8DA3BA are limited to chart marks; and Green, Gold, and Red status cues follow the Badges, Tags, and Alerts add-on.
3. Layout surfaces are square and only documented controls are rounded.
4. The interface contains no gradients or shadows.
5. Component states work and keyboard focus is visible.
6. Every branded page or screen includes the approved full horizontal logo by default, placed where it fits the composition, using the correct colorway, proportions, size, clear space, spacing, and hosted source. In the rendered result, verify the clear-space zone stays free of nearby content and titles or status labels do not read as part of the logo.
7. No West Monroe asset was fabricated, misrepresented, edited in place, or used outside its documented rights scope.
8. There is no overlap, broken layout, or page-level horizontal overflow.
9. Active reference guidance was applied only when its documented trigger matched; planned modules were not treated as runtime guidance.
