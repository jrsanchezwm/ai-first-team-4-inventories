---
name: wm-brand-assets
description: Find, visually evaluate, and return approved West Monroe logos, icons, hand-drawn accents, and photography from the bundled asset inventory. Use for HTML, PPTX, proposals, and other deliverables that need an exact hosted URL or local approved asset; do not use it as a substitute for brand or composition guidance.
---

# WM Brand Assets

Use this skill to make deliberate asset choices from the approved West Monroe inventory.

`$west-monroe-brand-for-ui-ux` owns brand rules. This skill owns discovery, visual inspection, exact URL or local-file resolution, and an evidence-backed asset handoff.

## Source Of Truth

- Inventory: `references/asset-inventory.json`
- Human index: `references/asset-index.md`
- Asset host: `https://assets.westmonroe-cloud.com`
- URL pattern: `assetHostDefault + "/" + asset.path`

The inventory has filenames and paths, not semantic photo captions, subjects, focal points, or orientation metadata. Text search is reliable for named logos and icons. It is not reliable for AdobeStock-numbered photography. Never claim a photo is relevant based on its filename or directory alone.

## Selection Workflow

1. Define the asset brief before searching:
   - semantic role: logo, explanatory icon, evidence image, editorial photo, or optional accent
   - concept the asset must communicate
   - light or dark background
   - desired orientation, crop, and placement
   - whether the slide still works without the asset
2. Search the narrowest relevant directory.
3. Return three to five plausible candidates, not a large unranked list.
4. Visually inspect every final photo, graphic, or unfamiliar icon candidate.
5. Select one candidate only when it adds meaning. Return `none` when the asset would be decorative filler.
6. Record the exact inventory URL, placement, crop intent, and rationale.

## Lookup

Named assets and icons:

```bash
python3 <skill-dir>/scripts/find_asset.py "white logo" --directory logos --limit 5
python3 <skill-dir>/scripts/find_asset.py "strategy" --directory icons/svgs --limit 5
```

Photography must be browsed visually because filenames are not descriptive. Generate a linked gallery without downloading the library:

```bash
python3 <skill-dir>/scripts/find_asset.py \
  --directory photos/industry \
  --limit 24 \
  --gallery /path/to/photo-candidates.html
```

Use `--offset` to inspect the next small batch. Do not select the first alphabetical photo merely because it was returned first.

## Logo Decisions

- Light surface: use the positive Grounded Blue horizontal logo.
- Grounded Blue or Dark Gray surface: use the white/reversed horizontal logo.
- Prefer SVG when supported.
- Preserve proportions and clear space; do not crop, recolor, stretch, shadow, or recreate.
- The compass is for favicon, browser-icon, or app-icon metadata—not ordinary slide/page brand placement.

## Asset-Type Guidance

- `logos`: exact approved identity files.
- `icons/svgs/*`: preferred scalable icons; match the literal concept and color context.
- `icons/png/*`: use when SVG is unsupported.
- `handdrawn-animations/*`: sparse directional or emphasis accents; do not use as content substitutes.
- `photos/abstract`: texture or conceptual imagery only when a clear editorial role exists.
- `photos/industry`: visually verified industry or work-context imagery.
- `photos/provocative`: visually verified bold editorial imagery for a deliberate story moment.

Avoid repeated stock photos, unrelated abstract imagery, photo grids used only to fill space, and photography that replaces a more useful diagram or information structure.

## Required Handoff

Return this record for each requested role:

```json
{
  "role": "editorial-photo",
  "concept": "people adopting a new operating model",
  "query_or_gallery": "photos/industry offset 24",
  "candidate_urls": ["https://assets.westmonroe-cloud.com/..."],
  "selected_url": "https://assets.westmonroe-cloud.com/...",
  "visually_inspected": true,
  "placement": "right 40 percent of slide",
  "crop_intent": "landscape crop with subjects on right",
  "rationale": "Supports the human-change message and leaves a quiet text field"
}
```

If nothing is suitable, set `selected_url` to `null`, explain why, and preserve an intentional no-asset composition.

## Local Placement

Download only the selected file when local bytes are required:

```bash
python3 <skill-dir>/scripts/find_asset.py "wm_h_rev_wht" \
  --directory logos --limit 1 --download-dir ./assets
```

## Validation

- URL matches an exact current inventory path.
- Asset role and background context are documented.
- Final photos/graphics were visually inspected.
- Logo variant matches the surface.
- The asset adds meaning and is not filler.
- Extension fits the target workflow.
- Local downloads include only selected assets.

When invoked as a seller-process child, return the completed asset handoff to the orchestrator and do not emit or repeat cross-stage transition questions.

