# Sleep targets and athlete profile

## Evidence used

- The American Academy of Sleep Medicine consensus recommends 9–12 hours per 24 hours for ages 6–12 and 8–10 hours for ages 13–18. For adults, it recommends at least 7 hours regularly.
- The athlete sleep consensus review notes that athletes may need more sleep as training demands rise, but it does not establish a universal extra-hours multiplier. BETTER therefore does not invent one. For adults, 7–9 hours is used as a practical planning range, not a medical upper limit.
- Sex is stored only as an optional athlete-profile field. It does not alter the default sleep range because the general age-based recommendations used here do not provide a separate male/female target.
- The training-demand preference is a user-selected programme preference, not a physiological measurement. BETTER keeps available hours and fixed sport commitments in view. For users under 18, the generator caps planned quality sessions at one per week as a conservative app guardrail; this is not presented as a universal medical rule.

## Missing data rules

- A blank sleep-duration field is omitted from the saved check-in.
- Missing, null and blank durations are excluded from averages and target-percentage denominators.
- An explicitly entered zero remains a recorded value; it is not used to represent an unrecorded night.
- The target percentage is calculated only from valid recorded sleep durations in the selected graph period. The lower and upper target boundaries are inclusive.

## Sources

- AASM healthy sleep duration summary: https://sleepeducation.org/healthy-sleep/bedtime-calculator/
- AASM consensus statement: https://aasm.org/wp-content/uploads/2017/07/Pediatricsleepdurationmethods.pdf
- Sleep and the athlete: narrative review and 2021 expert consensus recommendations: https://bjsm.bmj.com/content/early/2020/11/03/bjsports-2020-102025
- American Academy of Pediatrics, Resistance Training for Children and Adolescents (reaffirmed November 2024): https://publications.aap.org/pediatrics/article/145/6/e20201011/76942/Resistance-Training-for-Children-and-Adolescents
