# Asset Geometry And Approval Records

Read this optional reference only when exact geometry calculations or an approval record are needed. For asset discovery and source selection, use the required sibling `$wm-brand-assets` skill. This file has no inventory, local artwork, or asset-source instructions.

## Ownership Boundary

`SKILL.md` owns approved placement and interface rules. `$wm-brand-assets` owns discovery, visual inspection, asset metadata, and exact Azure-hosted URLs. This reference owns only derived geometry calculations and a procedure for documenting a requested use that exceeds the available guidance.

## Conditional Operation

1. Keep `SKILL.md` active and identify the asset role and context.
2. Use `$wm-brand-assets` to select the hosted asset and confirm its exact inventory URL.
3. Preserve the asset's intrinsic proportions. When an exact calculation is needed, use geometry from that selected asset's source or documented metadata; do not reuse dimensions from a former local package or another variant.
4. When the requested use remains outside approved guidance, create an approval record instead of inventing a rule.

## Geometry Calculation

For an asset with a measured width `W` and height `H`, rendered width at target height `T` is:

```text
rendered width = T x (W / H)
```

Use the UI/UX skill's minimum logo height and clear-space rules. If the selected asset's geometry or applicable rule cannot be confirmed, preserve the placement and request the missing information rather than guessing.

## Approval Record

When a requested crop, context, transformation, semantic role, operational-default replacement, or placement is not documented, record:

| Field | Required detail |
| --- | --- |
| Asset | Exact hosted inventory URL returned by `$wm-brand-assets` |
| Requested use | Page, component, channel, and intended semantic role |
| Context | Background, dimensions, breakpoint, and neighboring elements |
| Core rules applied | Relevant standalone requirements already satisfied |
| Missing decision | Exact guidance, metadata, or exception that is unavailable |
| Required output | Format, dimensions, crop, or placement decision needed |
| Approval owner | Brand owner or authorized project owner |

Until explicit approval is supplied, use the compliant fallback in `SKILL.md`, reserve the placement, or omit the asset. Do not alter the hosted asset or convert the approval record into inferred policy.
