# Product UI

For screens people work in: dashboards, admin and analytics views, settings, inboxes, queues, editors; and for the insides of product fragments shown on a marketing page. Judge them by consistency, density that fits the task and scannability, not impact.

Reuse the product's components and tokens first; a new pattern needs a reason the current ones cannot meet. Numbers are starting points; the brand wins.

Quiet is the starting point, not the goal. A clean screen fails when its first view is thin, has no product name, sets every metric in the same grey and offers nothing to do. What fills the gap is the product itself.

## Before drawing

- **Inventory in 8-12 lines:** objects and fields with units, realistic magnitudes (a new account has 1, 6 or 9 things), who comes and how often, the jobs with the most frequent first, and what belongs only to this product.
- **One data file** renders everything, with totals computed from the rows. A fact shown twice is one variable; every relative figure names its base ("vs a typical Monday").
- Design for the data the account has today, not the one it wants.

## One question per screen

- Name the screen's question and its finding: the fact of today that most needs attention. The largest thing answers the question, and the finding sits under the title beside the action that resolves it, not in a footnote.
- The other blocks answer the next questions. Delete a block with no question.
- At 1440×900 everything the brief names shows its header and first rows: lists of 4-6 rows with "View all", urgent items before long tables. A chart that is flat most of the time does not earn full width.
- The most frequent job is one click away.

## Shell and canvas

- Name the product in the shell, with brand and scope: a screen that could belong to anything looks like a template.
- A top bar only if it holds something real. Counters only on queues that ask for action. Navigation items reach other screens, never anchors in the current one.
- **The commonest failure is a grid that does not fit the data**, such as four KPIs in three columns. Choose columns from the number of items and write out the arithmetic so the grid closes.
- One gutter, one left edge, one right edge. Cards in a row share a bottom edge.
- `h1` is a noun, the object's name, not a greeting. One primary action per screen. A date range at page or card level, never both.
- A border or a shadow, not both; shadows only on what floats. Radii scale down when nested.

## Figures, charts and tables

- **KPIs** need no card each: a container divided by thin rules, or bare text, label above value. The figure that answers the question is at least 1.3× its siblings.
- Colour means good or bad, not up or down (rising latency is bad). A zero or undefined delta stays grey ("+4 (new)"), never a green "+0" or ">999%".
- **Charts** follow the question; with few numbers, no chart. One series, three at most. Bars start at zero, lines are straight (smoothing invents values), one hue marks one datum, and the event that matters is annotated. If a legend must explain which bar is which, encode it in the chart. Short or empty histories are drawn honestly; forecasts are dashed.
- **Tables:** no zebra. Figures right-aligned with `tabular-nums` (check the face has them) and fixed decimals. The identity column gets the width and is never the truncated one. Primary ink only for identity and the key figure. Missing data is a grey dash; a real zero is printed.
- One status marker per row; saturated fill only for the one rare call to action. Row actions in ink, not faded grey.
- No pagination on overviews. A full list shows its total and a fixed header.

## Forms and settings

- Label above the field; no floating labels and no placeholder as label. Disabled stays legible and says why.
- Each settings area opens its own view with its name as `h1`, instead of one long page of anchors.
- One save model per view, never mixed. Destructive actions come last, with the consequence in words and a confirmation naming the object.

## Type and density

About six sizes, 13-16 px for body and cells, nothing under 11. Three text levels, placeholders included, all meeting contrast. Row step, padding and type size move together: calm space is placed, unfinished space is left over (an empty column in every row, a card stretched to match its neighbour).

## States

- Loading, empty, no-results, error and success are distinct. Counts and sublines follow the filtered view.
- Empty keeps its frame and header, with one sentence and the first action where the data will be.
- Loading shows the final layout with values as flat grey bars at real size: no shimmer, no shift. Refresh keeps the previous values and updates a freshness mark.
- An error stays inside the failing block: what failed, when it was last good, a retry. Red is a signal: one mark per object.
- A wait toward a minute can be stopped or retried. Focus returns after closing a popover, and status changes are announced without moving it.

## Phone

The navigation folds. Tables become two-line row lists, with fields moved and not removed; one that must stay scrolls inside itself with a fixed first column, and the page never scrolls sideways. Blocks carrying actions move up. The tablet band is its own design.

## Tells of a generated dashboard

Prompts to justify, beyond the rules above: "Welcome back" with an emoji; icons in tinted circles; a sparkline in every KPI; a fat donut with labels on the slices; large radius, border and big shadow together; all-caps headers with checkbox, avatar, chip and kebab in every row; the accent on every button, tab and link; search, bell and avatar on every top bar; export, share and date picker crowded beside the title; placeholder people and companies.

Without tells and without substance you get a tidy template. Give the product a face from its own world: words of its trade in labels and empty states, one element only this product has, and the brand colour on the main datum.
