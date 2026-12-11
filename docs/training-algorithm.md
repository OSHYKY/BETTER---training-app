# Training Algorithm

## Inputs

1. Target event date or season events
2. Available training days
3. Weekly training-hour budget
4. Existing recurring sport and other commitments
5. Training frequency (beginner, intermediate or advanced), training ambition and (when supplied) age

## Training frequency\n\nTraining frequency is separate from day availability. Beginner, intermediate and advanced settings target two, three and four training days per week respectively, including days occupied by recurring sport or race events. BETTER only adds sessions on selected available days. High-effort fixed activities block the same day and adjacent days from additional training. Race week and post-event recovery are capped at two total training days; taper reduces the selected target by one day (with a minimum of two). These are conservative calendar-planning defaults, not universal training prescriptions.\n\n## Weekly time budget

The planner subtracts the duration of recurring commitments from the weekly hour budget, then divides the remaining minutes across the additional training days selected by the frequency setting. It rounds down, so generated training sessions do not exceed the remaining weekly time budget. If fixed commitments use all available hours, no additional training sessions are generated.

BETTER currently places one generated session on each selected day that is not occupied by a fixed commitment, provided there is weekly time budget remaining. This means selecting many available days can produce a high-frequency plan; remove days from the selection or edit the calendar if that does not match the athlete's intended training frequency. Availability and willingness to train should ideally be separate settings in a future planner revision.

## Event phases

The planner uses the following simple scheduling windows relative to the Monday starting a plan week:

- 0–7 days until the next event: Race week
- 8–21 days: Taper
- 22–56 days: Specific build
- More than 56 days or no upcoming event: Base building
- An event in the previous seven days, when another event is not within the next seven days: Post-event recovery

An imminent event takes priority over the post-event phase. These are app heuristics for organising a calendar, not universal training prescriptions or scientifically validated phase boundaries.

## Session placement

1. Fixed sport commitments are placed first and are not overwritten by generated training.
2. High-effort fixed commitments (RPE 7 or higher) block the same day and adjacent days from quality-session placement.
3. The planner selects zero, one or two quality sessions according to the number of available training days and event phase. Under-18 profiles are capped at one quality session per week as a conservative app safeguard.
4. Remaining available days are assigned easy skills, endurance or strength sessions using simple placement rules.
5. Review the generated plan against actual fatigue, other sport, health, experience and coach guidance. BETTER does not automatically prescribe or diagnose training readiness.

## Training load

Session load is estimated as duration in minutes multiplied by session RPE. Completed work and remaining scheduled work are shown separately. A scheduled item linked to a logged session is counted once, not twice. Forecast load is an estimate and is not a direct measurement of physiological fatigue or injury risk.


## Training intelligence

The separate training-intelligence engine reviews the previous 28 days of actual recorded sessions, including session type, duration, RPE, active training days and recent load. It also compares planned-session completion over the previous 14 days and checks the latest recovery check-in from the previous three calendar days.

Recommendations are prioritised in this order:

1. **Recover** when at least two of fatigue (4/5 or higher), sleep quality (2/5 or lower) and leg freshness (2/5 or lower) are flagged. If a future quality session exists, the user may choose to reduce its duration by approximately 20%; this is not applied automatically.
2. **Reschedule** when a fixed activity at RPE 7 or higher is scheduled within one calendar day of the next quality session, including a commitment scheduled for today.
3. **Reduce / hold** when at least two of the three latest actual sessions were at least two RPE points harder than planned.
4. **Replace / simplify** when fewer than half of at least four planned sessions due in the previous 14 days were completed.
5. **Reduce / hold** when the latest seven-day actual load exceeds 1.5 times the previous three-week average weekly load.
6. **Keep** when at least three actual sessions exist and none of the preceding rules trigger; this is not proof of full recovery.
7. **Build baseline** when there is insufficient actual training history.

The app distinguishes actual recorded feedback from a simple Done tick. A planned session marked Done without actual duration and RPE does not count as measured training history. These thresholds are conservative product heuristics, not validated medical or physiological decision rules. Recommendations do not diagnose fatigue or injury, and users retain control of all calendar changes.


## Weekly plan audit

The weekly calendar includes a separate plan audit. It checks for adjacent RPE 7+ days, three or more hard days, training frequency above the selected weekly target, no full rest day, planned duration above the weekly time budget and generated sessions outside selected availability. Recurring sport commitments are included without duplicating a matching calendar item. Completed planned sessions use actual duration and RPE when recorded. The audit is a transparent scheduling check, not a validated fatigue score, medical assessment or proof that a week is safe.


## Strava CSV activity import

The optional local CSV importer accepts Strava-style activity exports with Activity Date, Activity Name, Activity Type and Moving Time (falling back to Elapsed Time). It handles quoted CSV fields, maps common activity types, skips invalid rows and deduplicates against existing sessions by date, name and duration. The user chooses an estimated RPE for imported activities. Imports are marked estimated and are excluded from progression and actual-feedback intelligence until edited with real session feedback. Files are processed in the browser and are not sent to a backend.
