# t01 independent semantic review

Reviewed 2026-12-06 by the t03/t04 author after t01 authoring and its author-review file were complete. This pass independently examined all 40 prompts, all 112 answer options and their feedback, all 12 written models/rubrics, each stimulus, and linked source support. It is independent of the t01 author pass, not instructor approval.

## Findings and corrections

No incorrect MCQ keys or arithmetic results were found. Preserved every question ID, type, difficulty, correct option ID, and rubric weight.

1. **t01-23, hypothetical highlight:** Reworded the prototype highlight as a proposed interaction. The rendered line chart does not actually highlight the highest endpoint. Updated options a/c to refer to the proposal, preserving the endpoint-change question and key d.
2. **t01-25, diagram vocabulary:** Replaced the distractor's reference to separate boxes with separate nodes. The supported network renderer uses circles.
3. **t01-35, daily versus weekly target:** The original request for the single highest weekly count conflicted with the model's selection of one region-day cell. Clarified the target as the largest displayed region-day count, retitled the stimulus, and described its three weekdays as daily counts. This prevents interpreting the task as a row-sum comparison, which would give a North total of 48 and a South/West tie of 58 instead of the intended cell maximum 26.
4. **t01-35, equivalent evaluation designs:** The rubric now permits comparable data with a reasonable practice/order control, matching the model's defensible alternative of comparable datasets rather than requiring literal reuse of the same values.
5. **t01-37, unstated rubric demand:** Added an explicit request for one further interpretation limit of the event rate. The fourth criterion previously expected a caveat that the prompt did not ask for.
6. **t01-02/03/04/16/22/26/38, more direct sources:** Added the relevant Munzner chapter-1 sections. W2:6 is primarily a reading/topic list; the additional source directly explains human/computer roles, external memory, detail, and interaction rather than leaving those details supported by a table-of-contents slide alone.

Eleven question objects changed: seven received source-only additions, and four received wording/rubric/renderer-alignment corrections. No other topic, app, SVG, config, or author-review file was changed during this independent pass.

## Sources independently consulted

Re-read the chapter-1 material in guide-01.md and original W1:14-37, W2:5-33 and relevant W8 task/validation text in lectures.json. Read Munzner sections 1.2-1.7 directly in sources/munzner.txt, plus the guide's abstraction corrections.

Rendered and visually inspected the original PDFs for W1:22 (Anscombe), W2:27 (abstraction), W8:8 (four nested levels), and W8:11 (validation threats and evidence). Rendering was in memory; no source screenshots were added to the repository. W4:48 supports the noncausal interpretation of association. Every lecture URL's deck/slide membership was checked against lectures.json.

Sources support the conceptual rules applied to synthetic scenarios, not claims that these exact scenarios are lecture or actual-exam questions. Anonymous access to course links remains unverified.

## Complete item checklist

| Item | Verified answer / rubric and independent finding |
| --- | --- |
| 01 | b: cognitive comparison purpose, not decoration or waived data checks. |
| 02 | d: exploratory human relevance judgment; strengthened primary explanatory source. |
| 03 | a: computation follows a specified rule; semantic validity remains separate. |
| 04 | c: external memory reduces recall demands; directly checked textbook support. |
| 05 | d: row, type, and unit describe what. |
| 06 | a: action and target describe why. |
| 07 | b: dots and selection describe how. |
| 08 | c: context, comparison, encoding, implementation; no forced irreversible schedule. |
| 09 | c: workflow observations/interviews address the stated domain threat. |
| 10 | a: 60% versus 90%; counts answer a different question. |
| 11 | d: correct upstream choices are stipulated; unreadable labels concern the idiom. |
| 12 | b: code violates an explicit counting rule, so the demonstrated failure is implementation. |
| 13 | a: identical summaries do not imply identical structure or causal mechanism. |
| 14 | c: exact zero linear correlation coexists with the synthetic parabola; not causal evidence. |
| 15 | b: C is maximum through zero-based length; no staffing-productivity inference. |
| 16 | d: useful overview plus optional interaction matches the stated audience/task. |
| 17 | d: shared abstractions transfer while domain definitions still need checking. |
| 18 | b: a new audience and decision can change upstream requirements. |
| 19 | c: successful average reading does not establish relevance to a worst-hour task. |
| 20 | a: timing/correctness evidence is limited to tested implementation criteria. |
| 21 | b: arrivals alone do not identify who remains; faster rendering cannot restore exits. |
| 22 | a: an approved deterministic routine can be automated with appropriate inspection support. |
| 23 | d: changes -6 versus -1, not final-value ranking; clarified hypothetical highlighting. |
| 24 | c: a suspected failure mechanism is a testable threat, not an observed universal failure. |
| 25 | c: revise affected downstream dependencies; node geometry wording corrected. |
| 26 | d: overview/detail compromise retains investigation access without pretending all pixels are inspectable. |
| 27 | a: observational descriptive comparison remains valid while the causal task is unresolved. |
| 28 | b: all pilot rows have bounded evidentiary scope; no row establishes universal validity. |
| 29 | written: a defined typical measure, correct item/attributes, comparison target, and justified common-scale view. Alternatives remain accepted. |
| 30 | written: C=17, memory benefit, comparison mechanism, and valid limit are all requested and scored. |
| 31 | written: concrete job/comparison and implementation constraints without tool-first reasoning. |
| 32 | written: expected means 20 and 10, algorithm evidence, and scope limit. |
| 33 | written: temporal delay and latest-period trip ranking need distinct views; task-based alternatives accepted. |
| 34 | written: summaries and plots complement each other; rubric requires both roles and a concrete diagnostic concern. |
| 35 | written: a region-day maximum task, fair encoding comparison, performance measures, and bounded inference; prompt/rubric alignment fixed. |
| 36 | written: equal-group 70% versus pooled 54%; wrong specification differs from code that violates a correct specification. |
| 37 | written: preserve useful abstraction and denominator semantics; now explicitly asks for the scored interpretation caveat. |
| 38 | written: shared initial task plus analyst detail path, both populations tested; preference alone is insufficient. |
| 39 | written: [15,20) and coherent data/task/encoding/algorithm checks. Boundary convention and units are explicit. |
| 40 | written: each nested level has a concrete unresolved check; existing evidence is scoped rather than dismissed. |

## Separate arithmetic verification

A new read-only Python pass read the final JSON and independently calculated:

- 10: 60/100 = 0.6; 18/20 = 0.9.
- 14: centered cross-product sum = 0, with nonzero variances, hence Pearson r = 0.
- 15 and 30: maxima C=19 and C=17.
- 23: A=6-12=-6; B=8-9=-1.
- 32: North mean=20; South mean=10 minutes.
- 35: cell maximum South/Wednesday=26. Separately checked row sums 48,58,58 to diagnose the original wording ambiguity.
- 36: equal mean=7/10; pooled=27/50.
- 39: concurrency is 1,2,3,2,1,1 across [0,10), [10,15), [15,20), [20,25), [25,30), [30,40). Only [15,20) meets the threshold.

## Final verification

Final file has 40 questions, 28 MCQs, 12 written, the exact four difficulty/type quotas, seven correct keys per option ID, and 4-point integer-weight written rubrics. All source, concept, cross-link, model, option, and explanation fields validated. There are 37 cross-linked questions and 12 stimuli, seven non-table charts/diagrams. Graph endpoints/coordinates, table/heatmap dimensions, synthetic provenance, and time units were inspected.

No answer relies on unsupported palette meanings, shapes, or an unrendered highlight after the correction. This independent content review does not claim a separate browser screenshot or accessibility audit; the main agent owns app integration.
