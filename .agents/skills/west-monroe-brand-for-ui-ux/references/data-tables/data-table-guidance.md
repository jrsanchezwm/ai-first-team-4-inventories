# Data Tables

**State:** Active, approved guidance. Optional add-on for tables in West Monroe digital interfaces.

**Approval record:** Approved by the skill owner on October 21, 2026.

Follow the shared rules in [the core UI/UX guide](../../SKILL.md) for typography, colors, surfaces, controls, responsive behavior, and accessibility. This add-on owns table-specific structure, treatment, numeric alignment, and interaction guidance.

## When to Load This Add-On

Load this reference when a digital interface needs a data table. It applies to ordinary and interactive data tables. Do not add a table by default when a short value, sentence, or chart is clearer. Use a table when readers need to look up exact values, compare records, or act on rows.

Before implementation, establish each table's purpose, records, reader task, and existing project conventions. Recommend the approved default first. Explain an optional header column, banding, or interaction only when it helps the task or the user asks for it. Summarize the setup for confirmation when it involves meaningful choices; keep each table's approved setup consistent through implementation unless the user asks to change it.

## Table Structure And Header Meaning

- Use a header row when its cells name the fields shown below them. Header-row labels are bold.
- Use the first column as a header column only when its cells identify the record or item represented by each row. A value does not become a row header merely because it appears first or receives a color treatment.
- Keep ordinary data cells as data cells, even when a visual treatment gives a column extra emphasis.
- Before recommending a header-column treatment, establish what each row represents and whether the first-column values identify those rows. If that relationship is unclear, ask or recommend a structure based on what readers need to compare.
- For any visually differentiated header column, make every cell in the full column bold, including the upper-left corner cell and every body cell. Do not bold only the top label.
- Use color with structural and typographic cues. Visual emphasis does not create the underlying row-header relationship for assistive technology.

### Digital Table Semantics

- In HTML, mark header cells with `<th>` and data cells with `<td>`. For a simple table with a header row and a header column, associate cells with the relevant headers using `scope="col"` and `scope="row"`.
- For grouped, irregular, or multi-level headers, define relationships explicitly using appropriate structure, such as `scope="colgroup"` or `scope="rowgroup"`, or `id` and `headers` associations.
- In document and design tools, use the tool's structural header settings where available, and confirm that table relationships survive export. Bold or color alone is not semantic table markup.
- Give the table a clear accessible name through a visible title or caption, and describe its purpose when the surrounding page copy does not make it clear.

For implementation details, see the [W3C Tables Tutorial](https://www.w3.org/WAI/tutorials/tables/) and [guidance on tables with two headers](https://www.w3.org/WAI/tutorials/tables/two-headers/).

## Approved Visual Treatments

Use the simple header-row treatment with an unbanded body as the default. Choose one of the surface treatments below to fit the interface. Offer the optional header column or alternating rows only when useful; do not apply them everywhere.

| Treatment | Top accent rule | Header row | Body and dividers |
| --- | --- | --- | --- |
| Light · Neutral surfaces | Highlight Blue #0047FF | White with bold Grounded Blue labels | White body with quiet Light Gray dividers |
| Dark · Grounded Blue experiences | Highlight Magenta #F900D3 | Highlight Blue with bold White labels | Grounded Blue body with White text and visible Dark Gray dividers |
| Primary · Emphasized header | Highlight Magenta #F900D3 | Highlight Blue with bold White labels | White body with quiet Light Gray dividers |
| Secondary · Quieter supporting treatment | Highlight Blue #0047FF | Light Gray with bold Grounded Blue labels | White body with quiet Medium Gray dividers |

The accent rule is a visual cue, not a table header or status message. Keep table text on the text/background pairs approved in the core guide.

### Optional Header Column

Recommend or add a header column only when the first-column values identify the rows and help readers follow or compare records. It is optional; the default is a header row alone.

| Treatment | Header-column fill | Text and upper-left intersection |
| --- | --- | --- |
| Light · Neutral surfaces | Light Gray #E8EEF8 | Grounded Blue; bold every cell in the column, including the upper-left cell |
| Dark · Grounded Blue experiences | Highlight Blue #0047FF | White; bold every cell in the column, including the upper-left cell |
| Primary · Emphasized header | Grounded Blue #070154 | White; bold every cell in the column, including the upper-left cell |
| Secondary · Quieter supporting treatment | Light Gray #E8EEF8 | Grounded Blue; bold every cell in the column, including the upper-left cell |

When the optional header column is present, preserve its treatment down the full column. In the Grounded Blue and Primary treatments, use the specified fill in the upper-left intersection even though the rest of the header row uses a different fill.

### Optional Alternating Rows

- On a White table surface, alternate White #FFFFFF and Light Gray #E8EEF8 body rows. Keep the unbanded body as the default.
- On a Grounded Blue table surface, alternate Grounded Blue #070154 and Dark Gray #50658E body rows with White text. Use banding when it makes a dense or wide table easier to track.
- Keep dividers visible so row boundaries remain clear without color.
- If a header column is active, preserve its own fill and bold text down the whole column; apply banding to the other body cells.
- Keep the selected header-row and header-column treatments intact. Banding is a supporting cue; it does not replace header styling or semantic relationships.

### Table Anatomy

- The header row names columns.
- A header column identifies the record or item in each row.
- The upper-left intersection cell participates in both relationships when a row and column header are used.
- Data cells contain values associated with their headers.
- Alternating bands help readers track across a row; they do not change the meaning of the cells.
- The top accent rule is decorative structure only and does not convey data or status.

## Numeric Alignment And Cell Spacing

### Alignment

- Right-align amounts, percentages, counts, measurements, and other quantities that readers compare. Right-align the heading above each numeric column as well.
- Left-align names, dates, phone numbers, postal codes, and identifiers whose digits function as labels or codes rather than quantities.
- Use tabular numerals when the typeface supports them. Keep decimal precision consistent within a column. Align decimal points when the layout supports it; otherwise align values to the right edge.
- Keep currency and percent symbols visually attached to their values. Put a unit in the column heading when it applies to every value in the column.

### Padding And Vertical Alignment

- Use 16px of left and right cell padding by default. Left-aligned content begins 16px from the left cell edge; right-aligned content ends 16px from the right edge. Keep the opposite edge padded by the same amount.
- If a narrow layout still needs a compact table after choosing an appropriate responsive pattern, padding may reduce to 12px on each side.
- Do not compress padding to force a wide comparison table into the viewport; use a scrollable or stacked layout instead.
- Center content vertically in every header and body cell, including header-column cells. Let a row grow to fit wrapped content; do not clip text to preserve a fixed row height.

## Optional Responsive And Interactive Patterns

The basic table remains static. Add a responsive or interactive pattern only when the task needs it. Recommend the relevant option and explain its effect before implementation.

### Mobile Layout

- Choose a layout based on the reading task. Use a horizontally scrollable table for dense numeric data and side-by-side comparison.
- Use stacked rows for text-first directories or lists only when each value remains clearly paired with its column label.
- Do not silently remove important columns or make text too small to read. Keep a clear cue when more columns continue offscreen, and make the scroll area usable with a keyboard.
- Do not use sorting controls in a stacked layout where the original column headers are no longer visible. If sorting is needed, provide a separate, clearly labeled sort control and confirm the pattern.

### Sorting

- Add sorting only to columns with a useful, well-defined order. Keep other columns visibly non-sortable.
- Put a usable control in each sortable column heading. Show the active sort direction with a clear visual indicator and make the sort state available to assistive technology. Announce when the sort changes.
- Start with an order that suits the task. Sort formatted currency, percentage, date, and other values by their underlying values, not by displayed characters.
- Use one active sort column by default. Add multi-column sorting only when the task requires it and make the active sort order clear.

### Pagination

- Use pagination when people need to browse a large set of records or when showing all records at once makes the page difficult to use. Keep shorter tables together.
- Use 25 rows per page as a starting point. Offer page sizes such as 10, 25, or 50 only when people benefit from choosing the amount shown.
- Place pagination directly after the table. Show the current range and total, such as “Showing 1–25 of 248,” with clear previous and next controls.
- Preserve active sorting and filters when changing pages. If a changed filter removes the current page, return to the first available page. State whether selections persist across pages.

### Row Selection

- Add row selection only when people need to act on one or more records. Use checkboxes for multiple selections and a radio button only when the task requires one choice.
- Make the selection control's purpose clear for each row. Show selected state through the control and a visible cue; do not rely on row color alone.
- By default, “Select all” selects the current page. Offer a separate, explicit option to select all matching results when that broader action is needed.
- Show the number of selected rows and available actions. Define whether selections remain when people change pages or filters; do not clear them without explanation.

### Loading, Empty, And Error States

- **Loading:** Keep the table title and column context visible where possible. Show a clear loading or updating message. During refresh, retain current results when practical and identify them as updating so they are not mistaken for fresh data.
- **Empty:** Distinguish a table with no records from one whose filters return no results. For filtered results, offer a clear way to remove or revise the filters.
- **Error:** Explain that the table could not load and offer a retry when possible. Preserve the user's filters and page where practical. If older results remain visible, label them so their freshness is clear.
- Use text for each state, not color or an icon alone. Make dynamic status changes available to assistive technology.

For implementation examples, see [USWDS table guidance](https://designsystem.digital.gov/components/table/), the [W3C sortable table example](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/), and [W3C status-message guidance](https://www.w3.org/WAI/WCAG21/Understanding/status-messages).
