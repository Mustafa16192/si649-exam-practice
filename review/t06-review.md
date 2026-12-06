# t06 author review: color

Reviewed 2026-12-06 against PLAN.md, CONTENT-CONTRACT.md, src/types.ts, guide-02 chapter 6, guide-06 corrections, W7 slides 2-27, and relevant W6 perception material. Read original supporting text for W9 multivariate normalization, W10 interaction, W11 treemaps, W12 communicative emphasis, and W8 evaluation.

The W3C CSS Color 4 section 9.1 was opened live to verify the CIELAB axis correction: https://www.w3.org/TR/css-color-4/#lab-colors. No unstable tool syntax is assessed. Existing W7 bivariate-legend and W6 perception images were inspected; no source images or copyrighted passages were copied into published content.

## Structural verification

- 40 unique questions: 28 MCQ, 12 written.
- Foundation 8 MCQ + 2 written; intermediate 12 + 4; difficult 6 + 4; challenge 2 + 2.
- Exactly 7 correct answers each at a/b/c/d. All four choices have individual feedback.
- Every written answer has a model, general explanation, and 2-4 positive integer rubric weights totaling 4. Rubrics permit equivalent defensible designs.
- 13 stimuli: 7 tables and 6 actual charts (3 heatmaps, 1 scatter, 1 horizontal bars, 1 lines). Four chart kinds.
- 28 substantive cross-topic questions integrate data semantics, channel precision, perception, multivariate normalization, interaction, graph/hierarchy encoding, evaluation, and communication.
- Original synthetic data throughout. Every source URL matches an original slide ID or the verified W3C reference.
- No custom palette is assumed in a rendered stimulus. Rainbow, divergent fills, varying saturation, treemap regions, and bivariate palettes are described hypotheses where the renderer cannot show them.
- Scatter size means area. Color cues do not require literal hues. Line identities use the supplied names and patterns. All table headers are nonblank.

## Numerical and categorical checks

Independent Python arithmetic and exhaustive interval enumeration verified the following.

| Items | Check |
| --- | --- |
| 12, 33 | Independent scale positions: 10/20=.5 and 100/200=.5. Shared 0-200 positions: .05 and .5. Raw ratio is 10. |
| 13 | Sequence is 10,20,30,40,50,60: every increment is 10. Proposed rainbow change cannot alter those values. |
| 16 | L* is 55 in both specifications; a* and b* differ. No exact gamut or screen-color assertion is required. |
| 23 | C=53, B=50, A=48; gaps C-B=3 and C-A=5. |
| 24 | Endpoint Q=12, P=9; gap=3 requests/hour. |
| 25 | A=(120,6) is high-volume/low-delay; B=(80,14) is low-volume/high-delay at thresholds 100 and 10. |
| 27 | Range midpoint=(28+44)/2=36, distinct from stated target 30. |
| 28 | Absolute endpoint departures 5 and 20 differ fourfold. Shared -20..20 keeps the meaningful reference 0. |
| 30 | Min/max 10..200; A/B/C span only 2 of 190 units in the color domain. Exact printed values remain readable. |
| 31 | Equal normalized 1 values indicate separate column maxima, not equal original units or desirability. |
| 37 | Enumerated all integer values in each interval pair: A uncertain, B impossible, C definite, D impossible under delay>12 AND workload<100. |
| 40 | Actual minus targets: A=(+$20/hour,+1 percentage point), B=(-$10/hour,-1 percentage point), C=(0,0). Lower cost and higher reliability are the stated goals. |

## Item-by-item semantic audit

All distractors were checked against the stated assumptions. The following records identify each key and the distinction that makes it unique.

| ID | Key | Review |
| --- | --- | --- |
| t06-01 | b | Muted-to-vivid at approximately fixed hue/lightness is saturation; does not assume perfect perceptual independence. |
| t06-02 | d | RGB additive/display and CMYK subtractive/print distinction; neither implies perceptual uniformity. |
| t06-03 | a | HSL numerical steps do not guarantee perceived steps or quantitative order. |
| t06-04 | c | Corrects lecture sign reversal using W3C; L* remains lightness. |
| t06-05 | c | Publishing formats are explicitly unordered, so categorical identity is appropriate. |
| t06-06 | a | Counts without a central target support sequential order; an arbitrary median is not automatically a diverging reference. |
| t06-07 | d | Raw 37 degrees C or deviation 0 preserves the same meaningful target. |
| t06-08 | b | Redundant labels/shapes/patterns preserve meaning without relying solely on hue. |
| t06-09 | written | Four criteria cover three palette structures and a target legend with units/signs. |
| t06-10 | written | Separates semantic correctness from actual visibility; requires a concrete revision and intended-medium test. |
| t06-11 | d | Reassignment breaks identity across filter states, not axis origin or chart-family recognition. |
| t06-12 | b | Actual table domains establish why equal relative darkness differs in raw magnitude. |
| t06-13 | c | Sequential graphic is not falsely described as rainbow; replacement is explicitly hypothetical. |
| t06-14 | a | Large areas change emphasis; preserve treemap area meaning while adjusting saturation. |
| t06-15 | a | Proposed remedy preserves proportional area and supplements category identity. No minimum-size override is silently applied. |
| t06-16 | c | Equal L* does not imply equal complete color, equal RGB, or equal contextual salience. |
| t06-17 | b | Missing and known zero are distinct states; source linkage includes expressiveness and reference semantics. |
| t06-18 | d | Matrix legend must expose both variables. Blank top-left table header corrected to 'Delay class' after main validation flagged it. |
| t06-19 | b | Selection is visible interaction state; it neither changes the measurement nor becomes a permanent data category. |
| t06-20 | a | Composite darkness cannot be decoded as one higher original value or exact density from the value legend alone. |
| t06-21 | d | Signed wait difference is explicitly defined; desirability does not follow from sign alone. |
| t06-22 | c | Accessibility does not establish suitability for a continuous ordered attribute. |
| t06-23 | written | Numeric comparisons checked. Rubric permits bars or labeled compact tiles while retaining ordered color semantics. |
| t06-24 | written | Matches actual endpoints and existing named/patterned lines. Does not claim the renderer relies on hue alone. |
| t06-25 | written | Inclusive threshold definitions are explicit. Rubric requires both dimensions, units, boundaries, and a precision limitation. |
| t06-26 | written | Neither HSL nor CIELAB is treated as a guarantee. Rubric separates uniformity, access, and semantic fit. |
| t06-27 | c | Target differs from numerical midpoint; two-sided ranges may be unequal without changing the reference. |
| t06-28 | d | Absolute departure comparison needs matched magnitudes across arms; local variation is acknowledged as a different task. |
| t06-29 | b | Near-gray saturation can erase category distinctions. Legend ordering cannot restore the suppressed channel. |
| t06-30 | a | Outlier compresses color variation while values remain printed. Supports a disclosed detail view, not deletion. |
| t06-31 | d | Independent column normalization does not supply raw comparability or a quality score. |
| t06-32 | b | Unequal salience can create unintended priority; W12 supports communicative attention linkage. |
| t06-33 | written | Both independent/common t values computed. Rubric distinguishes mapping coordinates from perception. |
| t06-34 | written | Balances limited visible categories with stable identity. Aggregation/selection is disclosed and labels remain available. |
| t06-35 | written | Adaptive rescaling has a legitimate local benefit and cross-state risk; requires visible domain/state and comparison support. |
| t06-36 | written | Distinguishes surround perception from actual transparency compositing, with separate remedies. |
| t06-37 | a | Challenge revised to require two-variable interval reasoning, strict/inclusive boundary handling, and uncertainty classification. |
| t06-38 | c | Numerical correctness is not evidence of human discrimination; actual viewing-condition tests are still needed. |
| t06-39 | written | Separates measured magnitude, signed departure, and selection. Related topics are integrity and interaction, not a spurious narrative tag. |
| t06-40 | written | Incompatible units and desirability directions are explicit. Rubric rewards correct departures or A/B tradeoff, not an invented overall score. |

## Corrections and limits

The W7:10 sign labels are corrected in the questions and identified as a correction in the source label. The rendered heatmaps remain sequential; questions requiring alternative palettes describe them in words. Bivariate table codes are labels, not claimed actual colors.

Structural/content checks passed locally after the table-header correction. This review does not claim application rendering, browser accessibility testing, build completion, publication, or real-exam approval. Sources are course lecture links and may require access. No lecture PDFs were redistributed.
