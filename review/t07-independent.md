# t07: independent semantic review

Reviewed 2026-12-06 by the content worker who authored t09/t10, independently of the t07/t08 author. This is an independent agent review and separate recomputation, not an assertion of human instructor approval.

## Result

Reviewed all 40 questions, including every key, all 112 MCQ options and explanations, all 12 model answers and rubrics, source meanings, assumptions, cross-topic links, and all 10 synthetic stimuli. No incorrect MCQ keys or numerical answers were found. Eight questions received the concrete corrections or clarifications listed below. IDs, question types, difficulty assignments, correct option IDs, rubric point totals, and stimulus data were preserved.

The original author review files already existed. Both JSON files had 40 complete questions and their hashes remained identical across two reads separated by the source and semantic review, before any mutation. This avoided editing an active draft. All corrections used apply_patch and were confined to the newly authorized t07/t08 JSON files; the original authors' review notes were not changed.

## Concrete corrections

| ID | Finding | Correction |
| --- | --- | --- |
| t07-10 | The rubric required a staffing-effort assumption that the prompt did not explicitly request. | Asked the respondent to state the workload assumption needed for the staffing comparison. |
| t07-11 | An overall distinct-learner rate assumes learners are not repeated across workshops. | Made one-workshop-per-learner membership explicit in the synthetic note. |
| t07-21 | Main-agent figure QA identified that 'redraws this trend using' could imply the actual zero-based rendered line chart had a 96-100% axis. | Changed the prompt to 'proposes redrawing the displayed trend' and explicitly asked about the proposed redraw. Key c and its explanations remain applicable. |
| t07-22 | 'Decide against the task's priorities' was ambiguous and could sound like ignoring those priorities. | Changed it to 'judge it using the task's priorities.' |
| t07-25 | Pooling distinct students assumed disjoint class membership. | Stated that each student belongs to exactly one of the two classes. |
| t07-34 | The model caption asserted one-year follow-up and comparable cohorts, neither established by the prompt. | Removed those unsupported assertions and made follow-up/cohort comparability checks explicit before interpretation. |
| t07-36 | 'Requests per 1,000' did not name the denominator entity; the rubric also scored a change not explicitly requested. | Defined the rate per 1,000 eligible residents with consistent definitions, updated units throughout, and requested the raw change. Numerical values remain 80, 180 and +100. |
| t07-39 | Pooled student rates need non-overlapping pathway membership; the rubric scored the point change. | Stated one pathway per student within each year and explicitly requested the pooled percentage-point change. |

## Source and renderer verification

Reopened guide-02.md chapters 7 and 8 in full, and read the complete W8 and W9 original lecture text in sources/lectures.json. Relevant W10 identity, filtering, comparison-state, and feedback slides were already read directly for t09. Used guide-06's correction notes to avoid treating the rounded lecture lie-factor example as exact original measurements. Exact labels and deck/slide anchors were matched programmatically to the manifest, then their semantic relevance was checked while reading each question.

All 84 source references resolve to the exact locally supplied lecture identities and support the associated topic. Arithmetic, geometric rules, dominance, and binary dependency exercises are explicitly supplied or derived in the questions; they are not presented as copied lecture examples or actual examination questions. Study-order controls follow the guide's controlled-comparison clarification rather than a claim that the lecture quotes that exact procedure. No source URL correction was needed.

Read Figure.tsx without modifying it. Bar baselines, horizontal axis semantics, exact numeric labels, line-series legend behavior, ordinary scatter coordinates, and shared heatmap color domains match the question assumptions. Unsupported redraws, radar charts, parallel coordinates, glyphs, and projection behaviors are described hypothetically. Synthetic provenance notes do not give the keyed conclusions. This worker did not claim a browser screenshot review; the main agent supplied the t07-21 rendered-axis finding and is handling SVG labels.

## Every-question audit

The following audit was performed against the full JSON, including all option explanations and written criteria, rather than accepting the author's review table as evidence.

| Question | Key/type | Independent semantic check |
| --- | --- | --- |
| t07-01 | a | Rate key a uses the eligible entering cohort. Counts, shares of university-wide retained students, and program counts answer different questions. |
| t07-02 | b | Key b is 6 percentage points. Independently computed relative growth as 25/3 percent; competing level and ratio interpretations are incorrect. |
| t07-03 | c | Key c validates task/data abstraction. No rendering, palette, or comparative performance measurement is described. |
| t07-04 | d | Key d directly observes target-task hesitation and errors; unit tests and non-use interviews cannot provide that same behavioral evidence. |
| t07-05 | a | Key a addresses a claimed unsupported rank. Option d correctly remains false because a convenient category sequence alone is not invalid. |
| t07-06 | b | Key b removes decoration while preserving meaning. Other edits remove units, identities, or usable measurements. |
| t07-07 | c | Key c distinguishes confidence from correctness and latency. Confident errors do not validate the display. |
| t07-08 | d | Key d addresses both population and follow-up mismatch. Sorting, color, and averaging cannot repair those definitions. |
| t07-09 | written, 4 points | Written rubric matches the critique task. Rendered baseline50 produces lengths8,12,16; proportional comparison is2 versus raw33/29. No unsupported color assumption. |
| t07-10 | written, 4 points | Rates independently30% and15%, while backlog is30 versus90. Added an explicit request for the workload assumption already required by the rubric. |
| t07-11 | a | Key a remains75%; unweighted workshop mean70%. Added non-overlapping learner membership so pooling is unambiguously student-level. |
| t07-12 | b | Key b matches equal-effort repair workload. Independently computed site rates2% and4%, confirming that rate and count rankings differ. |
| t07-13 | c | Key c gives10 points and25% relative increase. The20% alternative uses the wrong baseline;125% is a level ratio. |
| t07-14 | d | Key d is4: data change1/4 and graphical-length change1. Actual horizontal bars honor the explicit30 baseline. |
| t07-15 | a | Key a uses disclosed position rather than omitted-zero length. Rejected alternatives conceal scales or invent different transforms. |
| t07-16 | b | Key b controls learning/order and comparable instances. Guide chapter7 explicitly supports this methodological clarification. |
| t07-17 | c | Key c isolates palette while keeping task/data/design comparable. Bundled changes cannot identify a component-specific cause. |
| t07-18 | d | Key d provides units and observable endpoints. Self-report and arbitrary timestamp aggregation do not measure elapsed task duration. |
| t07-19 | a | Key a scopes expert evidence accurately. No offered universal guarantee follows from inspection. |
| t07-20 | b | Key b verified from18/6=3 and24/12=2; relative decline1/3. Count-only and denominator-only alternatives fail. |
| t07-21 | c | Following main-agent figure QA, changed prompt to an explicitly proposed redraw. The actual line graphic remains zero-based; key c still evaluates the hypothetical96-100% scale and2-point rise. |
| t07-22 | d | Key d retains observed speed-accuracy tradeoff without inferential certainty. Reworded ambiguous 'decide against' as judging with task priorities. |
| t07-23 | written, 4 points | Written criteria align with requested task, accuracy, time, and qualitative observation; equivalent operational definitions remain acceptable. |
| t07-24 | written, 4 points | Written answer correctly diagnoses abstraction before implementation performance. Rubric checks measure, denominator and task evidence. |
| t07-25 | written, 4 points | Independent class rates90%,60%, pooled65%, mean75%. Added explicit disjoint class membership to support a distinct-student denominator. |
| t07-26 | written, 4 points | Written model scopes laboratory evidence and identifies workflow-fit risk. Field inquiry and a relevant retest are properly connected. |
| t07-27 | a | Key a: division by zero is undefined under the supplied formula. Absolute increase6 is valid; alternative percentages invent a baseline. |
| t07-28 | b | Key b:120/600=20%,60/150=40%. A changed represented population is not a causal change in cases. |
| t07-29 | c | Key c: A adds4 at100%; B adds40 at10%. Equal-effort demand makes the larger count difference relevant. |
| t07-30 | d | Key d states only an observed8-point gap. Source W8:32 supports investigating causes instead of asserting them. |
| t07-31 | a | Key a retains precise labels for81-versus82. Useful redundant information is not automatically decoration. |
| t07-32 | b | Key b:25/100=1/4. Lie factor is an effect ratio, not an accuracy percentage. |
| t07-33 | written, 4 points | Written rubric accepts fair within- or between-person designs and requires scoped performance evidence plus a remaining threat. |
| t07-34 | written, 4 points | Corrected the model caption: neither one-year follow-up nor comparable cohorts was supplied. These are now checks rather than asserted facts. |
| t07-35 | written, 4 points | Written rubric correctly reconciles label, denominator, and workflow findings at different design levels instead of declaring one method decisive. |
| t07-36 | written, 4 points | Inverse normalization gives80 and180, increase100. Added eligible-resident denominator and explicitly requested change to match the rubric. |
| t07-37 | c | Key c independently10/19=0.5263158. Area effect5/4, data effect19/8; radius-only distractor4/19 answers the wrong stipulated channel. |
| t07-38 | d | Key d correctly identifies missing weights and rounding losses. Neither rank-weighting nor an unweighted mean reconstructs exact pooled counts. |
| t07-39 | written, 4 points | Both pathway rates improve, pooled rate falls17.5 points. Added disjoint pathway membership and explicitly requested the graded point change. |
| t07-40 | written, 4 points | Written model identifies both task mismatch and unequal study tasks; the next test must use the director's actual rate-comparison target. |

## Independent numerical and logical checks

A separate read-only Python calculation loaded the saved stimulus data and used exact rational arithmetic where possible, explicit predicates, Euclidean distances, all pairwise dominance comparisons, and binary marginal counts. This recalculated the answers independently of the prose keys.

| Items | Verified result |
| --- | --- |
| 02,13 | 72% to78% =6 points and25/3% relative;40% to50% =10 points and25% relative. |
| 09,14 | Truncated lengths8,12,16; Cedar/Alder2 versus raw33/29. Second chart lie factor4. |
| 10,11,12 | Unresolved rates30%,15% with counts30,90; pooled completion75% versus group mean70%; failure rates2%,4% despite counts400,80. |
| 20,21 | Exposure rates3 then2 per million vehicle-kilometers, relative decrease1/3. Line97 to99 =2 points. |
| 25 | Class90%,60%; pooled39/60=65%; class mean75%. |
| 27,28,29,30,32 | Relative change from0 is undefined;20% overall versus40% selected; count increases4,40 at100%,10%; observed gap8 points; lie factor1/4. |
| 36 | Inverting the domains gives80 and180 requests per1,000 eligible residents; increase100. |
| 37 | Area change5/4; data change19/8; lie factor10/19=0.5263158. Radius-only distractor4/19=0.2105263. |
| 39 | A90% to95%; B50% to60%; pooled5/6 to79/120; change-35/2=-17.5 percentage points. |

## Final contract checks and limits

- Exactly 40 questions: 28 MCQs and 12 written.
- Foundation 8+2; intermediate 12+4; difficult 6+4; challenge 2+2, with MCQs listed first in each pair.
- Correct option IDs a/b/c/d each occur exactly seven times.
- All written criteria have positive integer weights totaling four; every option has feedback.
- Ten synthetic stimuli: six tables and four charts (two bars, one line chart, one heatmap).
- 29 genuine cross-topic questions, with no own-topic links.
- All IDs, source labels/anchors, schema fields, synthetic notes, and no-em-dash checks passed. No duplicate prompt across these 80 questions.
- Both banks passed the application's actual validateQuestion function via a read-only Node invocation after corrections.

Input SHA-256: `edbcca7b775711654a3294f1aafa64c0eb093ffbb544e77adb1b2e299abb3f8d`.

Reviewed final JSON SHA-256: `4d576eed955357c1babbdf6e0177250e20bc365862bbf1f688fa8e9caceaa75d`.

No remaining blocking content issue was identified in this review. Difficulty is an authored classification rather than empirical calibration. Source sharing permissions, full-app integration, and deployment were not verified or changed. No application files, original author review notes, commits, or publication state were modified.
