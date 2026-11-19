# Data Visualization

**State:** Active, approved guidance. Optional add-on for data visualizations in West Monroe digital interfaces.

**Approval record:** Approved by the skill owner on October 21, 2026.

**Source:** [West Monroe Data Visualization Codex](https://west-monroe-data-visualization-codex.west-monroe-2411.chatgpt.site/).

Follow the shared rules in [the core UI/UX guide](../../SKILL.md) for typography, approved text and background pairs, surfaces, responsive behavior, accessibility, and common components. This add-on owns chart-specific choices and treatments.

## When to Load This Add-On

Load this reference when the requested digital interface needs a chart, KPI visual, graph, or other data visualization. It covers dashboards, reporting views, and data-rich application screens. Do not add a chart just because the skill is active: use a clear sentence, number, or table when that communicates the information more directly. Use the Data Tables add-on for table-specific behavior. Presentation-slide charts are outside this add-on's scope.

Start by identifying the question the visual should answer. Preserve the supplied data and its limits. Do not invent values, interpolate missing points, or imply precision the source does not support.

## Choose a Visual Form

These are useful starting patterns, not a closed list. Choose another suitable form when it answers the reader's question more clearly and accurately.

| Reader's question | Starting pattern | Use it when | Keep clear |
| --- | --- | --- | --- |
| What is the current value or state? | KPI card or indicator | One value, status, target, or change carries the message. | Show the value, written state, and a visible non-color cue. Avoid traffic-light circles. |
| How do values compare? | Single-series bar | One measure is compared across a small ordered set or time periods. | Use Grounded Blue, a zero baseline by default, axis context, and direct values where space allows. |
| How do categories or series compare? | Multi-series or categorical bar | Several categories or series need to be distinguished. | Use the ordered data palette, clear labels, and visible mark outlines. Keep stacked segments adjacent. |
| How does a measure change over time? | Line chart | A trend or time series is the main story. | Use square points, direct labels where practical, and a clear time scale. Do not rely on a color-only legend. |
| How is a whole divided? | Donut, pie, or stacked bar | Composition matters more than precise comparison among parts. | Label parts directly where practical; keep segments adjacent. Choose another form when readers need precise comparisons or there are too many parts. |
| What is the main story, and what is supporting context? | Deemphasized comparison | Historical, benchmark, or secondary values provide context for one primary value. | Let context recede without hiding data that matters equally to the decision. |

## Data Colors

Use White as the general chart surface. Use Grounded Blue (#070154) for axes, structure, text on approved backgrounds, and a single data series when color does not carry category meaning. Follow the core guide's approved text and background pairs.

### Ordered Category Palette

Use this sequence when distinct colors are needed for multiple categories or series:

| Order | Color | Hex |
| --- | --- | --- |
| 1 | Highlight Magenta | #F900D3 |
| 2 | Light Blue | #00E8FA |
| 3 | Green | #1DD566 |
| 4 | Gold | #FFC700 |
| 5 | Purple | #B641FF |
| 6 | Light Green | #00FCB0 |
| 7 | Orange | #FF8A00 |
| 8 | Blue | #00A3FF |
| 9 | Red | #F52C00 |

A chart may start anywhere in the sequence. After the chosen starting color, continue forward in order and wrap from Red to Highlight Magenta. If a user asks to omit a color or begin with a named color such as Purple, honor that request and continue through the remaining sequence in order. Once a category has a color in a dashboard or report, keep that assignment stable across its related charts.

Use colors to distinguish data, not as decoration. Do not add palette colors to axes, labels, or unrelated interface elements solely for visual variety.

### KPI Colors

For data visualization KPIs, use Green (#1DD566) for positive, Gold (#FFC700) for neutral, and Red (#F52C00) for negative. Pair each color with a written state and another visible cue, such as a square marker, label, or direction. These meanings apply within data visualizations. The Badges, Tags, and Alerts add-on uses Gold for caution or review; keep the two context-specific meanings separate.

### Deemphasis Neutrals

Use these colors for secondary, historical, benchmark, or supporting chart marks when the primary comparison needs stronger emphasis:

| Color | Hex |
| --- | --- |
| Light Gray | #E8EEF8 |
| Medium Gray | #CED7E6 |
| Gray | #8DA3BA |

Use these colors for de-emphasized chart marks when appropriate; do not use them as chart text. Light Gray and Medium Gray retain their separate surface and border roles from the core guide. Gray #8DA3BA is an additional chart-only mark color; do not use it for interface text, controls, badges, or general decoration.

### Mark Outlines And Emphasis Points

- On White or Light Gray chart surfaces, outline data marks in Grounded Blue.
- On approved dark surfaces such as Grounded Blue or Dark Gray, outline data marks in White. Keep text and structure on the dark surface within the core guide's approved combinations.
- For every line chart, draw the connecting stroke as a solid Grounded Blue line on White or Light Gray chart surfaces, and a solid White line on approved dark chart surfaces. Keep the stroke tied to the surface, not to the series palette.
- Use square point markers. Outline each marker in the same surface-appropriate color as the connecting line. Fill markers with their series’ assigned color from the ordered category palette, and keep each series-to-fill assignment consistent across related charts. Magenta is an available series-marker fill; it is not reserved for emphasis-only points and must not color the connecting stroke.
- When multiple series share the same stroke color, identify them with consistent marker fills plus direct labels or a legend. Do not rely on marker color alone to identify a series.
- When a leader line crosses a colored mark on a light surface, use a 4px White under-stroke with a 1px Grounded Blue line over it. Start the leader line at the data point and lead it to the nearby label. On an approved dark surface, use a White leader line so it remains visible.

## Labels, Values, And Scales

- Give the chart a plain-language title or nearby copy that makes its question or takeaway clear.
- Label categories and values directly when that keeps the visual easy to read. A legend may support the reading but must not be the only way to identify data.
- Include units, time period, and necessary axis context. Add a source or date range when readers need it to interpret the result.
- Use consistent scales and baselines when charts are meant to be compared.
- Bar charts start at zero by default. Use another baseline only when the task calls for it; make the displayed range clear on the axis and in nearby copy so the size of the difference cannot be mistaken.
- Keep bars and stacked segments adjacent; do not create decorative gaps, exploded segments, or false visual breaks.
- Use the typography, number tiers, and minimum text size in the core guide. Emphasized infographic values and Large Stats use IBM Plex Mono Bold. Use IBM Plex Sans for headings and explanatory copy and IBM Plex Mono for the documented labels, captions, and values. Do not use Arial or another unapproved typeface.

## Accessibility And Responsive Use

- Never rely on color alone to communicate a category, status, or emphasis. Pair it with a written label and, where useful, a shape, position, direction, or line style.
- Keep chart text on core-approved text and background pairs. Do not apply chart data colors to text unless the text and background pair is approved.
- Make marks, connected segments, labels, lines, and outlines distinct at the size where they will be viewed. Avoid color-only legends, gradients, shadows, glow, 3D effects, and details that disappear at display size.
- Follow the core responsive and accessibility rules. At smaller sizes, preserve labels and comparisons; reflow or simplify a dense chart rather than shrinking text below the core minimum or relying on hover alone.
- If a visual cannot remain clear at a small size, provide a short text summary or an accessible exact-value view using the applicable project pattern.
