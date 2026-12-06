# Independent semantic review: t03

Reviewed 2026-12-06 by the t05/t06 content worker, independently of the t03/t04 author. All 40 questions, 112 options, 12 written models/rubrics, 11 stimuli, and source links were read. The JSON was inspected before the author's notes; mutations waited until both t03-review.md and t04-review.md existed and showed their completed author audits.

## Outcome and changes

No incorrect answer key, numerical result, contradictory distractor explanation, or invalid graph/table was found. IDs, keys, type/difficulty quotas, stimuli, and rubric weights remain unchanged.

Two source supplements were made, without changing content or scores:

- t03-18: added W8:30, which directly defines accuracy and completion-time evidence for task evaluation. Existing W8:10/15 and the problem-types guide were relevant, but this slide supports the named measures more precisely.
- t03-34: added W11:17, which directly distinguishes events, intervals, and overlap. Existing W4 derivation/temporal-feature sources remain appropriate context.

## Sources independently reopened

Guide-01 chapters 3 and 4 and their data/task context; guide-06 terminology corrections; original W4 slides 7-55; original W5 slides 3-44 where cross-topic encoding was relevant; W8:10,15,28,30; W11:16-24; the complete local source texts for the Practical Chart Selection Guide and Visualization Problem Types Reference Guide. Original slide IDs and labels were checked against lectures.json.

The formal consume/produce correction is preserved. The bank does not infer causality from W4:47's problematic phrasing. Search classifications explicitly use known/unknown identity and location before each step.

## Item-level checks

| Item | Independent finding |
| --- | --- |
| 01 a | Compare is the action; station counts are the target. Distractors substitute implementation or reverse the roles. |
| 02 b | Longest typical wait is an analytical goal even though the particular summary needs later definition. Controls/legend placement are techniques. |
| 03 c | Communicating an established finding is consume: present. File creation does not change the formal classification. |
| 04 d | The ratio creates an attribute and is derive; no note or saved state is described. |
| 05 b | Known branch and exact cell establish lookup unambiguously. |
| 06 c | Named record and unknown position establish locate. |
| 07 d | The known Tuesday row and unknown interesting hour establish browse. Heatmap values and labels match the prompt; no nonexistent highlight is assumed. |
| 08 a | Reading several attributes of one found shipment is identify, not a multi-target comparison. |
| 09 written | Four rubric components match action, target, measure definition, and comparable periods. Multiple defensible queue definitions are accepted. |
| 10 written | Derive, annotate, record match the three distinct operations. Explanation criterion rewards the distinction rather than another label repetition. |
| 11 c | Neither target identity nor search region is known, so explore. Discover is correctly treated as a different action level. |
| 12 d | A is the minimum at 18. No supplied reference supports an anomaly or significance claim. |
| 13 a | Concentration and an upper tail concern a distribution. The alternative extreme-only query is insufficient. |
| 14 b | Points show a decreasing relationship at the department level. No causal or independence claim follows from point placement. |
| 15 d | Absolute declines are 10 and 2. A low final value is a distinct target. Line time axis is explicitly weeks. |
| 16 a | Directed route A-C-D uses two links. Enumerated routes confirm it is shortest by hops; no reverse edges or A-D shortcut exist. |
| 17 b | Compatible boundary geometry is required to inspect overlap. Counts, colors, and ranks cannot supply it. |
| 18 c | Proposed evaluation reproduces the task. Added the direct source for accuracy/time measures. |
| 19 a | Saving the filter state is record; it is distinct from the transient filtering action and derived columns. |
| 20 b | The expressly casual curiosity motive is enjoy; no mandatory analytic need is invented. |
| 21 c | Similarity needs attributes, scaling, and a metric. Palette choices do not define numeric similarity. |
| 22 d | Cross-sectional observations are insufficient to justify a forecast; the problem-types source directly names model, validation, and uncertainty requirements. |
| 23 written | 90% and 80% computed independently; Oak is lower despite its larger retained count. Rubric preserves comparison and denominator context. |
| 24 written | Search changes from locate to browse when knowledge changes. Four criteria reward both names and reasons. |
| 25 written | Agent means cannot recover call-level tails. Required granularity and a suitable distribution view are both scored. |
| 26 written | Hypothesis examination is discover, communication is present, both consume. Valid examples of all produce actions are allowed. |
| 27 b | A threshold is a known condition, not a known qualifying item. The unspecified global region keeps location unknown. |
| 28 a | Harbor's -16-point change differs most from -4/-5/-4 peers. Question explicitly avoids significance. |
| 29 d | Aggregate association cannot verify individual causation. More colors or matching units cannot repair this mismatch. |
| 30 c | Marginal incoming/outgoing totals do not provide paths. Actual transitions and sequence information are requested without inventing edges. |
| 31 c | Independent calculation gives P/Q distances 10/4, then 1/4. The ranking reversal is correct. |
| 32 d | Enumerated weighted directed routes give 6 and 12 minutes. Distractor b names the same route but offers a false universal reason, so it is not also correct. |
| 33 written | Explicitly separates model validation from display comprehension. Model/rubric cover forecast uncertainty and relevant evidence. |
| 34 written | Intervals intersect on [10,15). Event starts and concurrency remain distinct. Added W11:17 as direct support. |
| 35 written | Accurate total reading does not validate a rate task. Rubric requires a corrected denominator and verifiable task result. |
| 36 written | One/multiple/full analysis-set queries are identify/compare/summarize. Spoken interpretation does not automatically derive new data. |
| 37 a | Subgroups favor A, pooled results favor B; distinct case weights explain the arithmetic without a causal claim. |
| 38 b | Discover; explore then locate; identify are correctly separated levels. A named result does not supply its position in another view. |
| 39 written | East/Central tie at 30%; West is 15%. Rubric explicitly preserves the tie, saved state, denominator, and inferential limit. |
| 40 written | Fairness is not defined by use counts; movement is not defined by geographic proximity. Rubric accepts defensible explicit references and requires missing evidence. |

## Arithmetic rerun from saved data

Python independently read the JSON and enumerated graph paths without relying on the author's answer strings:

- 12: minimum 18 at A.
- 15: Birch 20-30=-10; Cedar 13-15=-2.
- 16: paths A-B-C-D (3 links), A-C-D (2).
- 23: 45/50=.9; 160/200=.8.
- 28: 66-70=-4; 85-90=-5; 85-89=-4; 80-96=-16 percentage points.
- 31: raw Manhattan distances P=10,Q=4; revenue divided by ten gives P=1,Q=4.
- 32: S-T=12 minutes; S-U-V-T=2+2+2=6.
- 34: max starts=10; min ends=15; half-open intersection [10,15).
- 37: 9/10=.9; 27/90=.3; 72/90=.8; 2/10=.2; pooled A=36/100=.36 and B=74/100=.74.
- 39: 12/40=.3; 18/120=.15; 9/30=.3.

## Structural and graphic checks

40 unique IDs/prompts; 28 MCQs and 12 written; exact 8/2,12/4,6/4,2/2 difficulty/type allocation; seven correct keys of each ID. All written weights total 4. The 11 stimuli comprise four tables and seven charts/diagrams; 30 questions have genuine cross-topic applications.

Tables have nonblank headers and consistent row lengths. Networks use valid nodes/edges and 0-100 coordinates; arrows are required only for the explicitly directed diagrams. The horizontal bar labels are correct. Timeline colors are decorative and irrelevant to overlap arithmetic. Notes establish synthetic provenance and conventions without giving the answer.

All lecture URLs and their labeled slide numbers match the original source index. No app/config/build files, author-review files, commits, or publishing were touched. Browser rendering and deployment are outside this semantic audit.
