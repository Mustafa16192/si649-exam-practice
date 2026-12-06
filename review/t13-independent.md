# t13 independent semantic review

Reviewed 2026-12-06 by the t03/t04 author. All 40 questions were first reviewed read-only while Sagan completed authoring. Corrections were applied only after the coordinating user explicitly confirmed Sagan's final handoff. This is a separate semantic/source/arithmetic pass, not instructor approval.

## Result and concrete corrections

No incorrect MCQ key was found. All original numerical results were correct. IDs, question types, difficulty quotas, correct option IDs, and rubric weights are unchanged.

Eight question objects received focused corrections:

1. **17:** Replaced implementation-specific wording about the renderer's decorative styles with the conceptual distinction: line styles can distinguish series but are not uncertainty intervals.
2. **19 and 38:** Replaced W12:45 with W12:44 as the direct source for changed map thresholds. Independent visual inspection confirmed that slide 44 exposes the differing numerical legends, while slide 45 compares palettes under matching thresholds.
3. **22:** Clarified that the calculated rates are interval-average rates. Endpoint observations do not establish a constant instantaneous or yearly rate inside the unobserved interval.
4. **27:** Found exact numerical reuse of the t03-37 synthetic table. Replaced the t13 counts with a distinct scenario, preserving the narrative task and key a. Before: I 16/20, II 24/80; after: I 56/80, II 4/20. Recomputed the overall 40%-to-60% rise, both subgroup declines, and the 20%-to-80% case-mix shift. This independent note supersedes the author review's earlier numbers for item 27.
5. **30:** Explicitly asked the student to identify the highest median wait, aligning the broad message-writing prompt with its first rubric criterion.
6. **36:** Broadened the alternative-headline criterion to accept truthful formulations that preserve counterevidence rather than requiring the model's particular endpoint framing. Added an explicit prompt request to keep magnitudes interpretable, matching the scale/label criterion.
7. **39:** Explicitly requested additional evidence addressing the recommendation limit, which the rubric already required. Added a concrete capacity-decision evidence example to the model.

Only t13.json and this independent note were changed in this pass. No SVG, application, type, config, commit, or publication action was performed.

## Source checks

Read guide-03.md chapter 13 fully and the complete W12 text/slide-ID record in sources/lectures.json. Applied guide-06's correction separating formal consume/produce from W12's informal exploratory/communicative wording. W4:20/25 directly support the formal taxonomy in item 25; W8:10 supports matching verification evidence to claims in the AI/provenance scenarios.

Independently rendered and visually inspected original W12 PDF slides 34,35,37,38,39,40,41,42,43,44,45,51. These cover the retrospective Challenger evidence example, organizational framing, reversed axes, unequal time spacing, aspect-ratio effects, changing map thresholds, alternate palettes, and narrative genres. Renders were generated in memory and were not published or saved into the repository.

The narrative structures are supported directly by W12:52/53. Claims about unknown intent remain qualified. Challenger is treated as a retrospective evidence/communication example, not proof that one chart would have changed history. Five AI scenarios apply general course validation and evidence principles; they do not assert a new official taxonomy or current software behavior.

All source URLs were checked against the original deck/slide registry after correction. Public anonymous access to those course links was not tested.

## Item-by-item independent check

All options, option feedback, general explanations, prompts, stimuli, written models, and rubrics were examined.

| Item | Key / verified reasoning |
| --- | --- |
| 01 | b: audience-oriented supported message, preserving material evidence. |
| 02 | d: provenance, definitions, and analysis precede the claim. |
| 03 | a: overall change and route-level change are distinct audience targets. |
| 04 | c: 80 to 100 bookings is observed; trust, forecasts, and expansion are not. |
| 05 | d: capacity/crowding/cost evidence addresses an operational recommendation. |
| 06 | a: annotations focus reasoning without creating missing evidence. |
| 07 | b: prescribed ordering is author guidance, not neutrality or guaranteed correctness. |
| 08 | c: generated assertions and polish do not replace source/output verification. |
| 09 | c: guided opening then free exploration is martini glass; navigation diagram matches the prompt. |
| 10 | a: local interaction inside successive stages is interactive slideshow. |
| 11 | d: drill-down relevance trades off with uneven contextual coverage. |
| 12 | b: magazine genre and martini-glass control structure can coexist. |
| 13 | a: East gains 30/25%; West gains 20/50%. |
| 14 | c: B has the most boarding events, not necessarily unique riders or unmet demand. |
| 15 | b: net increase with a week-3 decline; universal monotonic growth is false. |
| 16 | d: C's -2-point change contradicts every-district improvement. |
| 17 | d: observations and forecast remain distinct; uncertainty must be supplied, not inferred from line style. |
| 18 | b: reversed-axis effect can be critiqued without inferring motive; clearly a hypothetical graphic. |
| 19 | c: colors supply different lower bounds, not exact values or direction; corrected direct source to W12:44. |
| 20 | a: four transactions, three distinct customers. |
| 21 | b: local rebound is true, but no new high relative to the full displayed history. |
| 22 | a: equal +10 changes occur over one and four years; average rates are 10 and 2.5. |
| 23 | d: relevant evidence plus institutional/engineering context; no guaranteed historical counterfactual. |
| 24 | c: actual input/version must match the claimed period, even when old-file arithmetic is correct. |
| 25 | c: discover/present are consume; derive is produce under the formal taxonomy. |
| 26 | d: +10 percentage points and +25% relative; additional counts are unknown. |
| 27 | a: revised synthetic counts produce an aggregate rise with two subgroup declines; all alternatives remain false. |
| 28 | b: percentage growth alone does not optimize unmet-need reduction. |
| 29 | written: evidence-limited headline, valid absolute/relative change, causal limit, and relevant additional evidence. |
| 30 | written: Harbor highest median and a truthful comparison annotation; prompt now explicitly matches the rubric. |
| 31 | written: context, changing-use evidence, qualification, and next decision evidence each have a distinct role. |
| 32 | written: guided grounding before local exploration; justified alternatives and concrete risk mitigations allowed. |
| 33 | written: observed/forecast boundaries, assumptions, supplied uncertainty, and conditional interpretation. |
| 34 | written: visible chart checks are separated from unseen data-processing claims; verification uses actual artifacts. |
| 35 | written: A has higher volume, B higher utilization; both definitions are explicit and neither alone settles expansion. |
| 36 | written: B's mid-period decline defeats the universal trend; alternative truthful headline formulations now receive credit. |
| 37 | written: essential evidence survives touch/print; optional interaction and comprehension testing remain appropriate. |
| 38 | written: scale-mapping effect distinguished from intent; direct threshold source corrected. |
| 39 | written: P loses volume but gains share as the whole shrinks; prompt/model now request the scored additional operational evidence. |
| 40 | written: A -50%, B +20%, omitted counterevidence, and causal overclaim are separately addressed. No pooled median is invented. |

## Separate arithmetic checks

Read-only Python with exact fractions independently recomputed all quantitative items from saved stimulus data or stated prompt constants:

- 04: 100-80=20 additional bookings.
- 13: East +30 and 1/4=25%; West +20 and 1/2=50%.
- 14: maximum B=240 boardings.
- 15: consecutive changes +40,-30,+50; net +60.
- 16: C=-2 points, so a universal positive statement is false.
- 19: threshold membership permits both 60-to-110 and 150-to-120; unchanged darkest class does not determine the direction.
- 20: 4 transaction rows and 3 unique customer IDs.
- 21: changes -40,-40,+30; net -50. Final 130 is below initial 180.
- 22: (20-10)/(1-0)=10; (30-20)/(5-1)=5/2 units per year.
- 26: 50-40=10 percentage points; 10/40=1/4.
- 27, final revised version: before (16+24)/(20+80)=2/5=40%; after (56+4)/(80+20)=3/5=60%. I changes 4/5 to 7/10, II changes 3/10 to 1/5. Both fall ten points while category I's share of cases rises from 20% to 80%.
- 29: +10 bookings, +1/5=20%.
- 30: Harbor=12, Hill=7; gap=5 minutes.
- 35: A=300/600=1/2; B=180/200=9/10.
- 36: A changes +5,+5 (net +10); B -5,+10 (net +5); C +10,+5 (net +15).
- 39: P changes -100/-25%; totals 1000 and 600; P shares 2/5 and 1/2, a ten-point increase.
- 40: A changes -1/2=-50%; B +1/5=20%.

The original and revised calculations both passed; item 27 changed for cross-bank example distinctness, not because the original arithmetic was wrong.

## Final validation and release boundary

Final read-back checks pass: 40 items, 28 MCQs, 12 written; foundation 8+2, intermediate 12+4, difficult 6+4, challenge 2+2; seven correct keys each for a/b/c/d; concrete integer rubrics totaling four points each. IDs, types, difficulty labels, and keys match the author's file exactly. Every required content/source field is present.

There are 38 cross-linked questions and 16 synthetic stimuli: nine tables, three line charts, two bar charts, one network, one heatmap. Seven are actual charts/diagrams. Graph coordinates/edges, table/heatmap shapes, horizontal bar labels, zero baselines, and numeric time units were checked. Hypothetical maps, inverted axes, unequal spacing, and uncertainty additions are not falsely attributed to rendered features.

This pass verifies content, source linkage, assumptions, math, and compatibility with the documented renderer. It does not replace the main agent's application integration or publishing checks. The independent content review is complete.
