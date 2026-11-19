# Badges, Tags, And Alerts

**Status:** Active, approved guidance for the West Monroe UI/UX skill. Use this add-on only when the requested design needs a badge, tag, or inline alert; these components are not defaults.

**Approval record:** Confirmed by the skill owner on October 20, 2026.

**Source:** [West Monroe Web Style Guide: Badges, Tags & Alerts](https://www.figma.com/design/UNrwVqKVbnRZ28mv0Dcy5u/West-Monroe-UX-UI-Brand-Gidelines?node-id=15576-2206&t=cMxwpOqDzaTFt5p3-1).

## Choose By Meaning

- **Status badge:** A short, non-interactive state or distinction. Use sentence case and keep the label to one to three words. Examples include “New,” “Draft,” “In review,” “Approved,” “Internal,” and “Archived.” A badge is not a button.
- **Tag:** A concise content classification, expressed as a noun or noun phrase; it may also identify an optional filter. Make a tag removable only when removal is a real action, and give its remove control an accessible name such as “Remove Healthcare.” Interactive filter states require a separate pattern.
- **Alert:** Important system feedback that may need attention or action. Use an alert only when the message matters to the user; it is not decoration.

Choose the pattern by meaning, not by color. Do not add any of these components merely because this skill is active.

## Semantic Status Colors

Use the approved status colors below only when a badge or alert communicates one of these outcomes. Keep the badge label or alert title visible so color is never the only cue.

| Meaning | Approved color | Use it for |
| --- | --- | --- |
| Positive or successful | Green `#1DD566` | A completed action or confirmed positive outcome. A status badge may use this for a genuinely successful state, such as “Approved” or “Complete.” |
| Caution or review | Gold `#FFC700` | A condition that needs attention, review, or caution before proceeding. A status badge may use this for states such as “In review” or “Needs attention.” |
| Negative or failed | Red `#F52C00` | A failed, blocked, or otherwise negative outcome. A status badge may use this for states such as “Failed” or “Blocked.” |

For badges, apply the mapped color only within a status-badge treatment already supported by the product. Keep badge text on a background approved by the core skill; this guidance does not define a new filled-badge treatment, shape, or size. Leave neutral distinctions such as “New,” “Draft,” “Internal,” or “Archived” neutral unless they communicate one of the outcomes above. Content tags do not inherit status colors.

## Alert Types And Messages

Use the visible alert title to state the type. Keep alert copy direct, specific, and useful. Explain what happened and the next step when action is needed. Avoid vague text such as “Something went wrong” when a recovery action is known.

| Alert type | Approved left accent-line color | Use it when | Message guidance |
| --- | --- | --- | --- |
| Information | Highlight Blue `#0047FF` | Useful information should be visible, without implying success, warning, or failure. | State the relevant information plainly. |
| Success | Green `#1DD566` | The system confirms a successful action or completed outcome. | Say what completed and what changed. Keep the message factual rather than celebratory. |
| Warning | Gold `#FFC700` | A risk, caution, or issue needs review before the user continues. | Explain the consequence and next step. Do not use Gold for a confirmed failure. |
| Error | Red `#F52C00` | An action failed or a blocking problem requires correction. | State what failed and give a clear recovery action. Do not use Red for a routine warning. |

The Figma examples use a White surface, Grounded Blue text, and a narrow, state-colored line at the left edge of the alert. Use the semantic alert color for that accent line; keep text on the White surface. Keep the alert title visible so color is never the only status cue. Do not set alert text directly on a semantic color unless that text/background pairing is separately approved in the core guide.

Apply the Green, Gold, and Red semantic mappings to status badges and inline alerts. For alerts, use the mapped hue for the left accent line and keep text on the White surface. For badges, follow the existing badge treatment and keep text on an approved background. The Information alert remains Highlight Blue `#0047FF`; content tags remain outside this status-color mapping. Do not use Magenta as an error signal. The Green, Gold, and Red status hues are the only data-palette exception; all other chart-series colors remain chart-only.

## Accessibility

- Do not rely on color alone. Keep a visible status label or alert title, and provide enough text to understand the outcome and next step.
- Keep static badges non-interactive.
- Make tag removal keyboard-accessible and provide a clear accessible name for the control.
- Use the core skill's approved text/background pairs and WCAG 2.0 AA contrast guidance for all text.

## Scope And Limits

This add-on covers static badges, removable tags, and inline alerts. It does not define toast timing, validation messages, notification centers, interactive filter states, or responsive behavior. Follow the core skill and existing project patterns for shared surfaces, borders, spacing, typography, and responsive behavior; do not infer fixed dimensions or shapes from the Figma examples.
