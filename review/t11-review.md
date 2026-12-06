# t11 author review: time

Reviewed 2026-12-06. Scope: `src/content/topics/t11.json`, 40 original practice questions. These are study questions, not actual-exam claims.

## Sources and coverage

Read PLAN.md, CONTENT-CONTRACT.md, and src/types.ts fully. Read guide-03 chapter 11 fully and the relevant chapter 12 connections; read guide-06 correction/coverage notes. Read original W11 lecture text, including slides 17-29 and 51-54, and relevant W12 11-18, W8 2, and W10 7 material from lectures.json. All published sources use original lecture URLs with verified slide IDs. The guide's separation of events, intervals, sampling, cyclic organization, and branching structure supersedes treating W11:17's compressed labels as one mutually exclusive taxonomy.

Coverage: temporal data models; intervals and overlapping resource use; line charts; irregular sampling; gaps and interpolation; small multiples; stacked areas and streamgraphs; calendars; spirals; connected scatterplots; event alignment; time brushing; animation; space-time cubes; aggregation; normalization; cohort definition; conditional summaries; observation windows; temporal joins; geographic comparisons; narrative/causal limits.

The questions on incomplete follow-up, weighted averages, changing composition, interval unions, cumulative-vs-daily measures, and combined exposure are explicit applications of the guide's measurement/comparability principles. The lecture links anchor those principles, not claims that the slides contain these synthetic examples or formal statistical methods. No unseen live animation, current software behavior, or oral lecture content is required.

## Mechanical validation

- Exactly 40 IDs, t11-01 through t11-40; all unique, in order.
- 28 MCQs and 12 written questions.
- Foundation: 8 MCQ + 2 written; intermediate: 12 + 4; difficult: 6 + 4; challenge: 2 + 2.
- Correct positions: a=7, b=7, c=7, d=7.
- 13 stimuli: 4 lines, 3 timelines, 1 heatmap, 1 scatter, 4 tables. Nine actual chart/diagram stimuli, exceeding both the six-total and three-graphic minimums.
- 34 items apply another topic; no self-links. Each cross-link was checked against the actual task or reasoning, rather than added as metadata only.
- Every item has concept, relatedTopics, explanation, and sources. Every option has separate feedback. All written rubrics have 2-4 positive integer-weight criteria totaling 4.
- JSON parsed successfully; required fields and allowed per-type fields checked. All source deck/slide IDs resolve against lectures.json. No em dashes.
- Final source-label reconciliation corrected t11-08's secondary hierarchy reference from the valid but wrong p4 slide to p5, matching its stated slide-5 parent-child source. No content, key, or quota changed.
- Final read-only integration check: all 40 items passed the application's actual `validateQuestion` function via Node type stripping. Source labels were also reconciled against actual slide pages, including a label spanning slides 15-16 whose anchor lands on slide 16.
- All stimuli explicitly identify synthetic provenance. Numeric time axes identify units. Tables and heatmaps are rectangular. No unsupported palette, shape, geographic projection, or automatic arrow behavior is assumed.

## Item-by-item semantic audit

For every MCQ, checked the keyed answer and all three alternatives under the stated assumptions. For every written item, compared model answer with prompt and each criterion, including valid equivalent reasoning. Findings below are verification notes, not additional requirements imposed on learners.

| Item | Key/type | Verification |
| --- | --- | --- |
| 01 | a | A trigger timestamp is an instant, not an observed duration, continuous sample, or known cycle. |
| 02 | c | Comparable start/end timestamps permit both duration and overlap; duration alone cannot locate intervals. |
| 03 | b | Repeated weekday alignment serves the requested pattern task; sorting dates by magnitude destroys it. |
| 04 | d | Interior band thickness isolates a component; top boundary is cumulative. |
| 05 | b | Both scatterplot axes are measures; path order carries time. Slope is not change per month. |
| 06 | a | Common date and quantitative domains preserve magnitude differences. Independent normalization changes the measure. |
| 07 | d | Hour of day is recurring phase; aggregation does not retain full chronology. |
| 08 | c | Alternative futures need branches and ancestry, not one realized path or an additive stack. |
| 09 | c | Endpoint rates are 10 and 2.5 liters/hour. Irregular x coordinates are explicit; no continuous observation is claimed. |
| 10 | a | Unobserved gap is not zero; interpolation must not be called measurement. |
| 11 | d | Intersection is [90,150], lasting 60 minutes. Endpoints alone have zero duration. |
| 12 | b | Both periods average 100 orders/day; Q still has the larger total. |
| 13 | b | Thickness changes 30 to 20, so -10, despite both cumulative boundaries rising. |
| 14 | d | Stage comparison needs event-relative time and retained original dates/reference meaning. |
| 15 | a | Every weekend cell is below every weekday cell in its row. Causes and future guarantees are unsupported. |
| 16 | c | Brush scope requires endpoints, label, and included count; underlying file size is not displayed evidence. |
| 17 | d | West gains 50 versus East 20; East gains 50% versus West 25%. Endpoint-only note avoids inventing intervening observations. |
| 18 | b | Stable-axis component lines answer precise-trend task; stack outline does not. |
| 19 | c | A smoothed turning point needs verification against samples and method disclosure. |
| 20 | a | Fixed month angles reveal periodic phase; exact annual totals and causal claims do not follow. |
| 21 | c | 80/4=20 minutes among observed buyers. Nonbuyers are neither zero-time nor minute-60 purchases. |
| 22 | d | Full record declines after day 2 and ends below day 1; selected recovery must be scoped honestly. |
| 23 | a | 600/30=20 jobs/day. Unweighted average 25 and summed rate 50 answer neither pooled question. |
| 24 | b | Cube occlusion is not missing movement; coordinated 2D and temporal controls address inspection. |
| 25 | a | t1/t3 share x=10 but differ in y; leftward motion is not declining output. Stimulus is explicitly unconnected points to be connected hypothetically. |
| 26 | c | Union=20 minutes; summed durations=30 alarm-minutes; intersection=10. Unit-of-analysis distinctions are explicit. |
| 27 | d | Both device rates rise; pooled 73% falls to 27% because weights shift. Complete follow-up eliminates an unintended alternative explanation. |
| 28 | b | Event-relative and calendar views address different timing explanations; causal evidence still needed. |
| 29 | written | Point at 10:12; repair interval lasts 45 minutes; outage duration remains unknown. Rubric separates these claims. |
| 30 | written | Calendar-aligned weekday view and annual aggregation are distinct tasks; rubric accepts justified equivalent views. |
| 31 | written | Single technician creates a 20-minute conflict, but no dependency is implied. Resource assumption is in prompt. |
| 32 | written | Two aligned time axes reveal peak ordering; separate y units avoid false equal-unit comparisons. |
| 33 | written | Zero and logging failure differ; NA/pattern/text repair is hypothetical and need not be rendered. |
| 34 | written | Pause/revisit and simultaneous reference address different animation limitations. Common encodings are required. |
| 35 | written | Growth is 20% versus 50%; seasonal comparison does not establish campaign causality. |
| 36 | written | Complete seven-day eligibility requires signup+7<=30; day 29 has only one elapsed day. Rubric permits justified alternative handling. |
| 37 | written | Total=140, mean=20, day-4 excess=40. No-carryover assumption makes daily peak operationally relevant. |
| 38 | written | Nonnegative additive stack plus stable-baseline component views and linked state answers both tasks. |
| 39 | written | Daily and cumulative counts are incomparable as stated; differencing needs initial value and aligned boundaries; backlog also needs initial backlog/compatible populations. |
| 40 | written | Boardings×1000/(eligible people×service days) has stated exposure assumptions. Counts are not unique-rider participation. |

## Independent numerical recalculation

Recomputed from the synthetic inputs with Python Fraction arithmetic, separately from answer text:

- 09: (20-10)/(1-0)=10; (30-20)/(5-1)=5/2 liters/hour.
- 11: min(150,210)-max(30,90)=60 minutes.
- 12: 2800/28=3100/31=100 orders/day.
- 13: (50-20)=30; (70-50)=20; change=-10.
- 17: East +20, 20/40=1/2; West +50, 50/200=1/4.
- 21: (5+15+20+40)/4=20 minutes. Assigning zero to four nonbuyers would falsely yield 10; assigning 60 would falsely yield 40.
- 23: (200+400)/(20+10)=20, while (10+40)/2=25 is wrongly unweighted.
- 26: 15+15-10=20 elapsed minutes.
- 27: mobile 1/10 to 18/90 = 10% to 20%; desktop 72/90 to 9/10 = 80% to 90%; pooled 73/100 to 27/100.
- 29: 11:05-10:20=45 minutes; 31: 80-60=20 minutes.
- 35: 20/100=20%; 45/90=50%.
- 36: latest complete-window signup=30-7=23.
- 37: 6×10+80=140; 140/7=20; 80-40=40.
- 39: dimensional check: cumulative units minus preceding cumulative units yields per-period count; backlog is initial backlog+cumulative arrivals-cumulative resolutions for compatible records.
- 40: dimensional check yields boardings per 1,000 eligible people per service day; within-month constant population is stated, otherwise exposure must be adjusted.

## Caveats

Content and renderer-contract checks are complete. This worker did not change or run the application renderer, deploy, commit, or claim public-link accessibility. Source links may require course access. Actual choropleth, spiral, stacked-area, and cube designs are described hypothetically when not supported by the shared stimulus schema. An independent reviewer may still refine wording or difficulty; the questions are original instructional applications, not instructor-certified answers.
