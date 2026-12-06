# Independent semantic review: t06 color

Reviewed 2026-12-06 by the t07/t08 authoring worker, independently of the t05/t06 author. Authoring completion was established before changes by the appearance of complete review files and a stable completed content snapshot.

## Result and concrete changes

Every one of the40 questions, all options/feedback, all written criteria, sources, assumptions, related-topic applications and stimuli was independently checked. No incorrect answer key or numerical result was found. Four questions were improved:

| ID | Finding | Correction |
| --- | --- | --- |
| t06-10 | Prompt allowed any two revisions or checks, but rubric required a visibility improvement plus a viewing-condition test. Two valid revisions could lose a point unexpectedly. | Prompt now asks for one practical visibility improvement and one intended-condition check. |
| t06-11 | Three distractors concerned border pixels, zero axes and chart-family recognition rather than plausible consequences of remapped colors. | Replaced them with legitimate within-view numeric tasks; prompt now explicitly holds values, scales and brand labels fixed. Cross-state brand tracking remains d. |
| t06-23 | Rubric required grounding the critique in values/differences and precise comparison, but the prompt only implied the main task. | Prompt explicitly states fine numerical comparison and asks use of shown values or differences. |
| t06-38 | Two distractors used arbitrary category-count and decorative-legend claims, weak for a challenge question. | Replaced with plausible but insufficient numeric color-capacity and perceptual-color-space evidence. Actual viewing-condition performance tests remain c. |

No IDs, keys, type/difficulty quotas, source references, criterion weights, cross-links or stimuli were changed. Original author notes and application files were left alone.

## Source verification

Read the guide's complete color chapter and perception context, plus source corrections. Reopened all substantive W7 original lecture text and relevant W6 material; checked W8:10, W9:12/18/29, W10:5/9/11/12, W11:8 and W12:6/27 for cross-topic applications.

All105 references were validated against exact lecture week/page/slide IDs or the official external source. The known CIELAB sign correction was checked directly against [W3C CSS Color4, CIE Lab and LCH](https://www.w3.org/TR/css-color-4/#lab-colors), accessed2026-12-06. The source confirms positive a toward red, negative a toward green, positive b toward yellow and negative b toward blue, and describes Lab/LCH uniformity limitations. No version-sensitive browser feature is assessed.

The audit distinguishes a numerically defined color coordinate from perceived color differences, and separates palette semantics from contrast/accessibility. Missingness, common domains, normalization and selection-state claims are supported by the cited expressiveness, color-consistency and interaction material.

## Per-item independent semantic audit

| ID | Key | Independent result |
| --- | --- | --- |
| 01 | b | Muted-to-vivid changes saturation under the stated approximately fixed hue/lightness conditions. |
| 02 | d | RGB additive display versus CMYK subtractive print roles correct; neither is claimed perceptually uniform. |
| 03 | a | Equal HSL hue steps need not produce equal perceived differences or reliable numeric ordering. |
| 04 | c | CIELAB corrected signs independently verified against W3C; source label explicitly flags the lecture slip. |
| 05 | c | Publishing formats are nominal; categorical distinction is appropriate without an invented order/reference. |
| 06 | a | Counts with no meaningful two-sided reference use a sequential structure. An arbitrary median is not enough for divergence. |
| 07 | d | Neutral37°C or explicitly transformed zero deviation respects the actual target. |
| 08 | b | Redundant labels/shapes/patterns preserve status when hue is unavailable; increasing saturation is no universal remedy. |
| 09 | written | Three palette choices and target-difference units/signs align with the four criteria. |
| 10 | written | Palette semantics do not guarantee projection visibility. Prompt revised to align with improvement-plus-check rubric. |
| 11 | d | Stable identity mapping supports tracking across filters. Distractors revised to credible unchanged-scale tasks. |
| 12 | b | Local midpoints10 and100 can have the same darkness. The values remain valid; the cross-panel reading is limited. |
| 13 | c | Rainbow is a hypothetical replacement, so the actual sequential renderer is truthful. Uneven transitions can create apparent boundaries. |
| 14 | a | Large-area saturation should be assessed at actual size; preserving treemap area avoids discarding hierarchy magnitude. |
| 15 | a | Renderer maps size to area, matching the note. Labels/additional space preserve workload mapping while supporting category recognition. |
| 16 | c | Equal L*=55 with different a/b means equal specified lightness coordinate, not identical color or universal salience. No swatches are fabricated. |
| 17 | b | Unknown values must not be silently shown as known zero change. A separate labeled missing-data treatment preserves meaning. |
| 18 | d | A complete bivariate legend must identify both variable directions and all combinations; palette codes are explicitly labels. |
| 19 | b | Accent means temporary selection state, not changed measured values or a new permanent category. |
| 20 | a | Transparency can confound individual-value color with overlap; darkness alone cannot recover arbitrary values or counts. |
| 21 | d | Actual-minus-target sign is separated from desirability. Units and reference must remain visible. |
| 22 | c | Accessibility and semantic order are distinct. A categorical palette's successful simulation does not justify continuous magnitude. |
| 23 | written | Fine comparison task and required numeric grounding are now explicit.48/50/53 and differences match the graphic. |
| 24 | written | Q ends12 versus P9; preserved named/pattern cues match the line renderer. Print visibility still needs checking. |
| 25 | written | A high-volume/low-delay, B low-volume/high-delay. Threshold directions, inclusivity, units and bin precision are correct. |
| 26 | written | HSL uniformity and perfect Lab/accessibility guarantees correctly rejected; actual display testing remains required. |
| 27 | c | Arithmetic midpoint36 differs from target30. Unequal target-side ranges must be handled explicitly. |
| 28 | d | Common magnitude mapping supports absolute departures; independently stretched -5/+20 endpoints cannot mean equal magnitude. |
| 29 | b | Near-gray low-confidence saturation suppresses distinctions in similar department hues; channel interference is the issue. |
| 30 | a | The200 outlier compresses10/11/12 into a narrow range. Printed values remain accurate; undisclosed deletion/transformation is rejected. |
| 31 | d | Equal normalized maxima do not establish equal raw values or desirability. Heatmap legitimately displays normalized numbers. |
| 32 | b | Unjustified salience can create an accidental narrative priority. Legend correctness does not cancel it. |
| 33 | written | Local0.5/0.5 and common0.05/0.5 verified. Numerical mapping is explicitly separated from perception. |
| 34 | written | Reduced simultaneous categories must preserve identity; labels, search, subsets and disclosed aggregation are valid remedies. |
| 35 | written | Local scaling can reveal variation but break cross-state absolute readings. Current domain and stable-reference support are required. |
| 36 | written | Opaque surround effects and translucent compositing are distinct mechanisms with distinct remedies. |
| 37 | a | C definitely qualifies; A uncertain; B/D impossible under integer inclusive intervals and strict selection thresholds. Exhaustively checked. |
| 38 | c | Numerical correctness and a perceptual model do not establish human accuracy. Distractors improved; actual-condition performance testing stays correct. |
| 39 | written | Magnitude, signed target departure and selection cannot ambiguously share one vividness meaning. Rubric requires separated meanings and explicit difference definition. |
| 40 | written | Raw dollars/hour and reliability percentages are not commensurate. Targets and desired directions are explicit; no unsupported overall optimum is required. |

## Independent numerical and logical checks

Saved JSON data were independently recomputed using Python rational arithmetic, direct endpoint extraction and exhaustive interval enumeration:

- t06-12: local midpoints(0+20)/2=10 and(0+200)/2=100.
- t06-16: both L coordinates are55; chromatic pairs(25,15) and(-25,-15) differ.
- t06-21: actual minus target=-8 means eight minutes below target.
- t06-23: B-A=2,C-B=3,C-A=5; C is largest.
- t06-24: Q endpoint12 minus P endpoint9=3 requests/hour.
- t06-25:120>=100 and6<10;80<100 and14>=10, giving the stated two classes.
- t06-27: observed range midpoint(28+44)/2=36, but target-based extremes are-2,+14.
- t06-28:absolute arm endpoint ratio20/5=4; neutral stays atzero for signed deviations.
- t06-30: normalized positions for10,11,12,200 are0,1/190,1/95,1.
- t06-33: independent positions1/2,1/2; common-domain positions1/20,1/2.
- t06-37: tested every integer pair within each supplied interval. Results A uncertain,B impossible,C definite,D impossible.
- t06-40: cost/reliability departures A=(+$20/hour,+1 percentage point),B=(-$10/hour,-1point),C=(0,0). C meets both boundaries; A/B have opposing tradeoffs.

## Structure and graphic checks

All post-edit checks pass:40 questions;28 MCQs/12 written; exact difficulty/type subquotas;10/16/10/4 difficulty totals; seven correct IDs each; four-point written rubrics;105 valid references;28 cross-linked questions.

Thirteen stimuli:7 tables,3 heatmaps,1 scatterplot,1 horizontal bar chart and1 line chart. Six stimuli are actual charts, across four kinds. Table headers match row widths; heatmap dimensions match row/column labels; values are finite; size values are positive; bar baseline is zero.

Inspected all stimuli against the user renderer contract and Figure.tsx. Actual heatmaps remain one shared sequential min/max scale with exact values. Rainbow, independent panel domains, bivariate swatches and diverging alternatives are explicitly hypothetical or tabular. The workload scatter explicitly uses proportional area, never radius. Horizontal bar axis labels are correct. Named solid/dashed line cues are real, so the grayscale question can legitimately refer to them. Notes identify synthetic data and mappings without supplying answer conclusions.

No unresolved key, numerical or graphic/prompt errors remain. This pass does not substitute for browser screenshot/accessibility QA or prove that course lecture links are anonymously accessible.

Before SHA-256: 5d3dc8fc6c42d965566840efaddf29a94ffccbce0b40b0b2cfc572bfb0809368
After SHA-256: 37b849b0342606c97c22d4f527a93b4062625b790628d5ca59fbd937cbd43340
