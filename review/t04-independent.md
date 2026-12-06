# Independent semantic review: t04

Reviewed 2026-12-06 by the t05/t06 content worker. All 40 questions, all 112 options and their feedback, 12 written models/rubrics, 11 stimuli, and references were independently read. JSON inspection preceded reading the author's audit. Changes waited until both author-review files were present.

## Outcome and concrete corrections

No erroneous key or numerical answer was found. All IDs, keyed option positions, type/difficulty quotas, numeric stimuli, and rubric scores were preserved.

Prompt/rubric alignment improvements:

1. t04-09 now states that comparing price against fuel economy is the primary task, seating capacity is secondary, and manufacturer identifies groups. Previously the rubric required the two main quantitative position mappings without the prompt explicitly identifying that priority.
2. t04-14 now says that reading minutes and comment counts were measured on the same day. This removes a possible ambiguity between one point per student and repeated student-day observations.
3. t04-33 explicitly asks for a limit on interpreting the relationship, matching the existing rubric's causal-inference caution.
4. t04-34 explicitly asks for the tradeoff of retaining independent scales, matching the existing fourth rubric point.

Source improvements:

- t04-13 and t04-25: added W11:21 for its explicit treatment of gaps and interpolation.
- t04-34: added W9:18 for shared versus free scales.
- t04-40: added W8:28 and W8:30 for controlled comparisons and operational accuracy/time measures.

Seven question records changed because t04-34 received both a wording and a source improvement. No answer-key, option, stimulus, or rubric change was needed.

## Independent source verification

Reopened guide-01 chapter 4 with chapters 2-3 context, guide-06 corrections, original W5:3-44, W4:7-55, relevant W6 perception text and Munzner channel-effectiveness passages, W8 evaluation slides, W9:18, and W11:21. Read complete local text of the Practical Chart Selection Guide and Visualization Problem Types Reference Guide.

Official documentation was independently opened live on 2026-12-06:

- [Vega-Lite box plots](https://vega.github.io/vega-lite/docs/boxplot.html): verifies that the stated IQR rule selects an observed whisker endpoint within a cutoff; alternate whisker conventions exist.
- [Vega-Lite density](https://vega.github.io/vega-lite/docs/density.html): verifies estimated density, bandwidth choice, and separate density/count scaling.

The bank assesses these stable concepts with explicit assumptions, not API syntax or unverified defaults.

## Item-level checks

| Item | Independent finding |
| --- | --- |
| 01 a | Point mark versus position channel distinction is correct. Visible circle area does not by itself make it a region mark. |
| 02 b | The actual scatter uses x,y,area,group hue as described. Size values are employee counts and renderer area proportionality fits the prompt. |
| 03 c | Scatterplot is the idiom; point, position, and library are different levels of description. |
| 04 d | Explicit arbitrary nominal progression creates the semantic problem; no blanket ban on lines is claimed. |
| 05 b | Categorical hue represents unordered product-family identity. All alternatives imply unsupported order or quantity. |
| 06 c | A legitimate part-to-whole pie is stipulated, so the comparison isolates effectiveness. Position advantage is task-qualified. |
| 07 d | Quantitative intervals versus nominal categories distinguish histogram from bar chart, not touching geometry. |
| 08 a | Zero preserves length ratios; position-only exceptions are correctly acknowledged. |
| 09 written | Clarified task priority to match the existing position-channel rubric. All four mappings and the record unit remain required. |
| 10 written | Rubric separates valid composition semantics from fine-comparison difficulty. Common-scale alternatives are allowed. |
| 11 c | Radius 6*sqrt(100/25)=12 pixels. Incorrect choices confuse area with radius scaling. |
| 12 d | Actual nonzero baseline is intentional: visible lengths 5/10 versus values 95/100. Numeric axis labels follow the horizontal renderer. |
| 13 a | Missing week is not zero or observed linear change. Source strengthened with explicit lecture treatment of gaps. |
| 14 b | Added common-day assumption so one student per point has a clear observation interval. Paired quantitative positions fit the task. |
| 15 d | Half-open bins yield 2,4,2. Duplicated 5s and the 10 boundary are handled correctly. |
| 16 a | IQR=8, cutoff=30, observed whisker=29. Documentation confirms the supplied convention; no default must be memorized. |
| 17 b | Density smoothing can change apparent modes without changed observations. Sample count is not automatically violin width. |
| 18 c | Overlapping respondent groups do not partition respondents. A share-of-selections denominator is a valid explicitly relabeled alternative. |
| 19 a | Middle stacked segments lack common starts; totals remain legitimate. The other options deny valid data or confuse legend with geometry. |
| 20 b | Matrix structure and fine value ranking are distinct priorities. Exact cell labels are acknowledged, not hidden by the question. |
| 21 c | Integral width/height can interfere with independent reading; size/hue comparison is qualified rather than treated as universal independence. |
| 22 d | Automated recommendation must honor semantics, task priority, and grayscale constraints. |
| 23 written | L=100 jobs,30% repairs; M=200,60%. Rubric separates counts from normalized composition and follows the staffing task. |
| 24 written | Actual network has equal nodes and schematic layout. Only measured link weights justify a new strength mapping. |
| 25 written | Missing value is not zero; source added for line-gap/interpolation treatment. No corrected view is said to recover the unknown month. |
| 26 written | Summary, binned frequency, and estimated density tradeoffs are accurate; compatible comparison settings and alternatives are permitted. |
| 27 b | Geography legitimately occupies position when spatial clustering is the target. A ranked secondary view can support precise value reading. |
| 28 a | Equal coarse frequencies do not determine within-bin shape, exact values, or mode count. |
| 29 d | Restricted labeled position axis legitimately exposes a 0.3-unit difference. No baseline-length encoding is present. |
| 30 c | Identical five-number summaries can conceal shape. Feasible distinct datasets verified under one stated quartile convention. |
| 31 c | Ordinal order does not establish equal gaps or a meaningful zero. Text storage does not change the data semantics. |
| 32 d | Equal count increases of 20 correspond to relative increases of 20% and 100%. Indexed view is explicitly labeled. |
| 33 written | Added explicit request for interpretation limit. Unlike-unit panel comparisons and a paired scatterplot are correctly separated. |
| 34 written | Counts differ tenfold despite equal .9 panel fill. Added explicit tradeoff request and direct shared-scale source. |
| 35 written | Many-hue discrimination and grayscale loss are distinct limitations. Pair-focused redesign preserves axes and identity. |
| 36 written | Totals 20/200 normalize to 10/80/10 in both groups. Equal bins and denominators are explicit. |
| 37 a | Only the key meets signed magnitude, fine comparison, nominal identity, and grayscale constraints. It describes a hypothetical chart, not unsupported renderer output. |
| 38 b | Derived remaining units 20,15,10 make C closest to capacity in absolute units; utilization is deliberately a different task. |
| 39 written | Strict price<1000 and inclusive battery>=12 are preserved. Nominal and ordinal semantics are distinct; secondary weight can use details rather than overcrowding. |
| 40 written | Counterexample and precision task support conditional choices. Added direct evaluation-method/measure sources; rubric does not require a universal winner. |

## Independent numerical rerun

Python read the saved question data and recalculated:

- 11: radius 12 pixels.
- 12: lengths [5,10], geometric ratio 2; data ratio 100/95=1.0526315789.
- 15: durations [2,4,5,5,7,9,10,12] produce bins [2,4,2].
- 16: 18+1.5*(18-10)=30; largest eligible observed tail value is 29.
- 20: ascending cells are Beacon/Wed 11, Atlas/Mon 12, Beacon/Mon 15, Atlas/Wed 17, Atlas/Tue 19, Beacon/Tue 20.
- 23: totals 100,200; repair proportions .30,.60.
- 29: difference .3 units.
- 30: independently checked the feasible arrays A=[0,9,10,10,11,19,20,21,29,30,30,31,40] and B=[0,1,2,10,19,20,20,20,21,30,38,39,40]. Under type-7 interpolation, their quartile index positions are 3,6,9 in zero-based indexing and both summaries are [0,10,20,30,40].
- 32: (120-100)/100=.20; (40-20)/20=1.00.
- 34: 90/100=9/10=.9 while 90/9=10.
- 36: totals 20,200; each frequency vector [.1,.8,.1].
- 38: slack [20,15,10] units.

## Integrity and renderer checks

40 unique IDs/prompts; 28 MCQs/12 written; exact foundation/intermediate/difficult/challenge quotas; seven keys each a/b/c/d; four-point rubrics. Eleven stimuli include five tables and six actual charts across five kinds. Thirty-five questions use genuine cross-topic concepts.

The only nonzero bar baseline is intentional critique item 12. Actual scatter uses proportional area, categorical hue, and explicit units. Line time axes identify weeks. Heatmap uses a common sequential scale with exact numbers. Network nodes are equal and positions schematic. Pies, box plots, violins, stacked bars, threshold guides, and grayscale modifications are hypothetical designs, not falsely asserted as rendered graphics.

All lecture URLs and labeled slide numbers match the source index. Notes disclose synthetic provenance and conventions without leaking keys. No author-review or application files were changed, and no build, browser, or deployment result is claimed.
