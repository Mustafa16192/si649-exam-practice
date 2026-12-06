# t13 narrative, evidence and AI verification: author review

Reviewed 2026-12-06. This is a second-pass author audit with independent numerical recalculation, not instructor approval or review by another person.

## Contract and scope

- Exactly 40 questions: 28 single-answer MCQs and 12 written.
- Foundation: 8 MCQ + 2 written. Intermediate: 12 + 4. Difficult: 6 + 4. Challenge: 2 + 2.
- Correct option IDs: a=7, b=7, c=7, d=7. Every option includes specific feedback.
- Each written question has four concrete one-point criteria, totaling four. Equivalent valid reasoning and justified alternatives are acceptable.
- Every item has concept, relatedTopics, explanation and source links. All 40 prompts and concept labels are distinct.
- 38 questions apply other topics. Examples: t13-03 action/target (t03), t13-14 boarding-event granularity (t02), t13-17 forecast time/uncertainty (t11/t07), t13-19 cross-panel color meaning (t06/t12), t13-25 formal action taxonomy (t03), t13-39 changing denominators (t02/t07).
- 16 stimuli: nine tables plus seven actual charts/diagrams (one network, two bars, three line charts, one heatmap). All are original synthetic examples.
- Five explicit AI/provenance applications: 08,20,24,34,40. They apply course evidence and validation principles rather than inventing an AI taxonomy.
- Scope was changed by the coordinating user to t13 only. No t14 JSON or review file was written. Preliminary official tool-document checks produced no t14 question draft.

## Source review

Read PLAN.md, CONTENT-CONTRACT.md and src/types.ts fully during the initial assignment. Read guide-03 chapter 13 and guide-04's tools and AI-verification discussion. Also used guide-06's explicit correction of W12's informal exploration/produce terminology.

Read all W12 lecture text and source slide IDs from sources/lectures.json. Visually inspected the image-dependent W12 slides 34,37,38,39,41,43,45,51 from the original PDF. This included the retrospective evidence-selection example, alternate organizational layouts, axis inversion, unequal temporal spacing, cross-map scale interpretation and the genre diagram. Read W4:9-27 to confirm the formal action taxonomy, especially W4:20 and 25. Earlier W8:10 supplies evidence-matching and validation support for AI output review.

Every source URL in the JSON was checked against the actual deck and slide ID registry. The cited slides support concepts applied to new scenarios; they are not claimed to contain the synthetic records. No lecture screenshots or lengthy source text are reproduced. Public unauthenticated access to course links was not checked.

Important distinctions retained:
- Discover and present are consume actions in the formal taxonomy; derive is produce. W12:5's broad rhetoric is not used as the formal definition.
- Observation, interpretation and recommendation require different support.
- Critique identifies the effect of a visual choice without inferring deceptive intent from appearance alone.
- Challenger is a retrospective lesson about evidence and communication, not proof that one chart would have guaranteed a different outcome.
- AI assertions about filtering or checking are not treated as proof that the intended artifact was produced.
- Forecast line style is not represented as an uncertainty interval.

## Per-question semantic review

All four options were checked for each MCQ. The stated assumptions make the listed key uniquely defensible; wrong options express distinct misconceptions. Written rubrics were checked against their prompts and model answers.

| ID | Key / expected response | Audit notes |
| --- | --- | --- |
| 01 | b: supported message for audience | Communication redesign is distinguished from copying analyst controls or removing inconvenient evidence. |
| 02 | d: examine evidence first | A preferred policy explanation is not a reason to select supportive rows; direction alone is insufficient. |
| 03 | a: overall summary versus route changes | Audience questions name different targets. A ranking of final levels does not answer either change task. |
| 04 | c: bookings 80 to 100 | Only that observation is measured; trust, future continuation and a new branch are unsupported extensions. |
| 05 | d: operational evidence | Capacity, crowding and cost address a vehicle recommendation; display preference does not. |
| 06 | a: supported contextual annotation | Annotation can explain a comparison but cannot create a denominator or causal evidence. |
| 07 | b: author ordering | Prescribed order does not establish neutrality, accuracy or unrestricted reader choice. |
| 08 | c: verify actual data/output | AI polish, repetition and claimed confidence do not replace independent checks. No blanket rejection of AI is implied. |
| 09 | c: martini glass | Guided opening then free exploration is explicit. Diagram is navigation, not a data relationship or causal graph. |
| 10 | a: interactive slideshow | Interaction occurs within ordered stages; mere interactivity does not define a martini glass. |
| 11 | d: relevance versus missed context | Choosing a neighborhood can narrow coverage; defaults remain editorial. |
| 12 | b: genre plus structure | Magazine style and martini glass classify different dimensions and are compatible. |
| 13 | a: East absolute, West relative | Independently computed +30/25% and +20/50%; final value is not growth. |
| 14 | c: B has most boardings | B=240 event count; neither unique people, unmet demand nor access is supplied. |
| 15 | b: higher endpoint with week-3 dip | Complete sequence includes -30 between weeks 2 and 3. Local decline does not establish failure. |
| 16 | d: disclose C and narrow claim | C=-2 points contradicts every district. A possibly positive aggregate cannot rescue a universal statement. |
| 17 | d: distinguish forecast and uncertainty | Actual stimulus names observed and forecast series; it does not contain an uncertainty band. Recommendation requests supported uncertainty information. |
| 18 | b: axis mechanism without motive claim | Axis reversal is a described hypothetical, not an unsupported renderer feature. Intent remains unknown. |
| 19 | c: two different lower bounds | Equal class appearance does not mean equal values or exact doubling. The actual stimulus is a legend-definition table. |
| 20 | a: four transactions, three people | Source identity is visible; independent count corrects the AI caption's unit. |
| 21 | b: local rebound, no new high | Month 3 is 130 versus initial 180. Both a local +30 and overall -50 are true. |
| 22 | a: rates 10 and 2.5/year | The hypothetical spacing flaw is described, not rendered. Table preserves actual elapsed years. |
| 23 | d: relevant evidence plus process | Does not assert a deterministic historical counterfactual or universal chart superiority. |
| 24 | c: reconcile input and intended period | Correct arithmetic on the wrong version does not validate the intended claim. Relabeling is not recomputation. |
| 25 | c: consume/produce distinction | Checked W4:20 and 25; linked W12:5 provides the contrast whose informal terms are qualified. |
| 26 | d: +10 points, +25% relative | Counts remain unknown without denominators; half of 100% is not a doubling argument. |
| 27 | a: aggregate rise, subgroup declines | Before 36%, after 74%; category rates 90 to 80 and 30 to 20. Changed mixture explains compatibility, not cause. |
| 28 | b: match target to capacity decision | Neither relative growth nor waiting-list total alone settles allocation. Defaults can suppress relevant comparisons. |
| 29 | written: observed booking rise | Accepts a supported headline and a correctly expressed change; requires causal limit and relevant additional evidence. |
| 30 | written: Harbor median 12 | Annotation example difference is five minutes versus Hill; median does not reveal full distribution or causes. |
| 31 | written: four-stage reasoning | Criteria require distinct context/evidence/qualification/next-evidence roles rather than a list of attractive chart names. |
| 32 | written: grounded hybrid design | Martini glass is a good fit, but justified alternatives can earn credit; risk and mitigation must match. |
| 33 | written: forecast boundaries and uncertainty | All four criteria concern communication of supplied model evidence; no interval coverage level is invented. |
| 34 | written: concrete verification workflow | Separates what is observable in an image from unseen filtering and calculations. Requests source/version and independent check. |
| 35 | written: volume A, utilization B | 50% versus 90% uses compatible supplied daily units. Average pressure is explicitly limited and does not settle expansion. |
| 36 | written: retain mid-period exception | B dips 70 to 65; all endpoints rise. Rubric allows simplification but preserves relevant evidence and common meanings. |
| 37 | written: central evidence available | Essential comparison must survive touch/print; optional exploration remains. Test checks comprehension and limits, not preference alone. |
| 38 | written: scale critique without accusation | Asks for scale specification and intended task to distinguish effect, mistake and unknown intent. |
| 39 | written: shrinking volume, rising share | P loses 100/25%, but share rises 40% to 50% as total falls. This tests changing-whole interpretation, not another absolute/relative-growth template. |
| 40 | written: AI source/output audit | A halves, B rises 20%; omitted B falsifies every-branch claim. Criteria distinguish arithmetic, selection, causal wording and artifact verification. |

## Independent numerical recalculation

A separate read-only Python pass used exact fractions and direct record/series calculations, independently of the answer prose.

- 04: 100-80=20 additional bookings.
- 13: East 150-120=30; 30/120=1/4=25%. West 60-40=20; 20/40=1/2=50%.
- 14: max(160,240,90)=240 at B.
- 15: consecutive changes +40,-30,+50; final minus initial =60.
- 16: C=-2 percentage points is a counterexample to a universal increase.
- 19: class thresholds are only lower bounds. Rates of 60 then 110, or 150 then 120, both satisfy the classes, illustrating that even the direction is not determined by the two colors alone.
- 20: four event rows, unique IDs C1,C2,C3 => three customers.
- 21: full-period change 130-180=-50; local rebound 130-100=30.
- 22: (20-10)/(1-0)=10 units/year; (30-20)/(5-1)=2.5 units/year.
- 26: 50-40=10 percentage points; 10/40=25% relative.
- 27: before (9+27)/(10+90)=36%; after (72+2)/(90+10)=74%. Within I: 9/10=90%,72/90=80%; within II:27/90=30%,2/10=20%.
- 29: 60-50=10; 10/50=20%.
- 30: Harbor=12 is maximum; 12-7=5 minutes above Hill.
- 35: A 300/600=50%; B 180/200=90%.
- 36: endpoint changes A +10, B +5, C +15; B's intermediate change =-5.
- 39: P 300-400=-100, -100/400=-25%; totals 1000 and600; shares 400/1000=40% and300/600=50%, +10 percentage points.
- 40: A (10-20)/20=-50%; B (12-10)/10=20%. No pooled median can be deduced from these two branch medians alone.

## Renderer review and integration boundary

All bars are compatible with horizontal rendering, a common quantitative x-axis and zero baseline. Questions do not rely on category-specific bar hues. Lines use named series and explicit time units; no meaning is assigned to a literal color or unimplemented uncertainty band. Heatmap has shared sequential meaning and exact numbers. The navigation network has directed arrows, equal-sized nodes and coordinates inside [0,100]. Hypothetical inverted axes, unequal spacing and maps are described in prompts and are not falsely claimed to be actual renderer features. Synthetic notes provide provenance and necessary conventions without naming an answer.

Read-back validation passed for IDs, counts, type/difficulty quotas, balanced keys, distinct options, four-point rubrics, source IDs, cross-links, stimulus dimensions and absence of em dashes. Browser layout, main-app integration, public source-link access and independent reviewer sign-off are separate checks owned by the main agent.
