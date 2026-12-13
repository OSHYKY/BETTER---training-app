# BETTER Training App

BETTER is a local-first training planner designed around real-life sport commitments, event goals and individual training sessions.

## Features

- Weekly calendar with editable daily agendas and drag-and-drop session rescheduling; fixed commitments and race events stay locked.
- Athlete setup for target events, available training days, weekly hours and fixed sport commitments.
- Suggested sessions with event-focused build and taper, supporting multiple season events.
- Custom workout designer: create reusable sessions with exercises, sets, reps/time, notes, duration and RPE; schedule saved workouts directly into the calendar.
- Workout reference library covering cycling, strength, skills and recovery.
- Session logging with duration, perceived effort (RPE), notes and planned-versus-actual feedback.
- Recovery check-ins for fatigue, sleep quality, leg freshness and actual sleep duration in hours.
- Daily custom habit tracker with per-day completion checkboxes and saved history.
- Analytics with selectable 7-, 14-, 30- and 90-day recovery graphs, plus weekly training-load bars that separate completed load from remaining pre-programmed activities and RPE-band counts that distinguish actual from planned sessions.
- Descriptive workload trends, transparent daily readiness prompts, an automatic weekly review and a weekly plan audit for hard-day spacing, rest days, frequency, availability and time budget. These are not validated medical or injury-risk scores.
- Manual performance benchmark log with date, test, result, unit and notes; BETTER compares only matching test names and units.
- Progression guidance checks for high-effort fixed sport commitments near the next planned quality session, alongside recent recovery and completed-session feedback.
- Browser-local storage and JSON backup export/import.
- Offline Strava CSV activity import with duplicate detection and clearly marked estimated RPE; no API credentials or backend required.
- Offline app shell through the service worker.
- Existing interval timer remains available at interval.html.

## Run locally

Serve the repository over HTTP (for example, use VS Code Live Server or Python's local HTTP server), then open the root page. Browser storage is local to that browser and device. Export a backup before clearing browser data or moving devices.

## Strava CSV import

Export your activity history from Strava and import the CSV in Session log. BETTER reads activity date, name, type and moving time (or elapsed time), skips duplicates and labels imported RPE as estimated. It does not connect to Strava or upload the file. Edit an imported session to replace the estimate with your actual perceived effort.

## Data and privacy

BETTER stores training data in this browser's local storage. There is no Strava connection or external account sync. Export a JSON backup to move data between devices.

## Weekly plan audit

The calendar audits consecutive hard days, three or more hard days, frequency above the selected target, weeks with no full rest day, weekly time-budget overruns and generated sessions outside selected availability. Recurring commitments are included without duplicating matching calendar items. This is a scheduling check, not a validated fatigue score or medical assessment.

## Training intelligence

- Session load is estimated as duration in minutes multiplied by session RPE. Weekly analytics show completed load separately from remaining scheduled load; pre-programmed activities contribute estimated duration × planned RPE until completed and recorded with actual effort.
- Recovery prompts use self-reported fatigue, sleep and leg-freshness check-ins alongside recent logged workload.
- A recovery adjustment is user-triggered, reduces only the next uncompleted quality session by 20%, and can be reversed.
- Marking a planned activity complete without entering actual effort records estimated load; editing a completed activity with actual duration/RPE records explicit feedback.
- Generated plans are scheduling aids, not individualized coaching prescriptions. Adjust for health, experience, other sport and how you actually feel.

## Project structure

- index.html — dashboard, athlete setup, weekly calendar and session log
- workout-builder.html — custom workout designer and calendar scheduling
- workouts.html — searchable workout reference library
- interval.html — interval timer
- js/planner.js — calendar, logging, recovery, habits, analytics and local persistence
- js/workout-builder.js — reusable workout templates and scheduling
- js/training-engine.js — training-load and recovery analysis
- js/plan-audit-engine.js — weekly schedule conflict and time-budget audit
- js/strava-import.js — local Strava CSV parser and duplicate detection
- js/app.js — interval timer logic
- css/planner.css — planner styles
- css/builder.css — workout designer styles
- css/styles.css — interval timer styles
- sw.js — offline app-shell caching

## Release readiness

Before announcing a release, confirm the latest GitHub Actions run is green, test the site on a real phone and desktop browser, verify the service worker update/offline flow, and confirm backup export/import using a throwaway test profile. The app is local-first and does not provide account sync or a hosted backup. See [Privacy & data](privacy.html).

## Automated checks

Run `npm test` with Node.js 20 or newer. GitHub Actions runs the same checks on pushes and pull requests to `main`. The release checks verify the offline asset list, service-worker cache isolation, page metadata, local asset references and manifest validity. Training and fatigue indicators are tracking aids, not medical advice or injury predictions.

## Privacy

See [Privacy & data](privacy.html). Training records are stored in browser local storage; CSV imports are parsed locally; JSON backups are exported by the browser. The static hosting provider may process ordinary technical request information.
