"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const engine=require("../js/training-engine.js");
const today="2026-11-22";
function fixture(){return {sessions:[],checkins:[],plan:{}};}
test("training load is duration multiplied by bounded RPE",()=>{assert.equal(engine.sessionLoad({minutes:30,rpe:7}),210);assert.equal(engine.sessionLoad({minutes:30,rpe:99}),300);});
test("two recent recovery flags recommend recovery focus",()=>{const d=fixture();d.checkins=[{date:today,fatigue:5,sleep:2,legs:2}];assert.equal(engine.analyse(d,today).status,"Recovery focus");});
test("stale check-ins do not drive current recommendations",()=>{const d=fixture();d.checkins=[{date:"2026-11-01",fatigue:5,sleep:1,legs:1}];assert.notEqual(engine.analyse(d,today).status,"Recovery focus");});
test("checkbox completion without actual feedback is excluded",()=>{const d=fixture();d.sessions=[{date:today,rpe:9,plannedRpe:5,actualRecorded:false},{date:"2026-11-21",rpe:9,plannedRpe:5,actualRecorded:false}];assert.equal(engine.analyse(d,today).harderCount,0);});
test("repeated high actual RPE recommends reviewing intensity",()=>{const d=fixture();d.sessions=[{date:today,rpe:9,plannedRpe:5,actualRecorded:true},{date:"2026-11-21",rpe:8,plannedRpe:5,actualRecorded:true}];assert.equal(engine.analyse(d,today).status,"Effort running high");});
test("four weekly buckets and intensity distribution are returned",()=>{const d=fixture();d.sessions=[{date:today,minutes:40,rpe:2},{date:today,minutes:20,rpe:5},{date:today,minutes:10,rpe:8}];const a=engine.analyse(d,today);assert.equal(a.weeks.length,4);assert.deepEqual(a.distribution,{easy:1,moderate:1,hard:1});});
test("planner parses and all static DOM references exist",()=>{const js=fs.readFileSync("js/planner.js","utf8");new Function(js);const html=fs.readFileSync("index.html","utf8");const ids=new Set(html.split('id="').slice(1).map(x=>x.split('"')[0]));const refs=js.split('$("').slice(1).map(x=>x.split('"')[0]);const missing=Array.from(new Set(refs.filter(id=>!ids.has(id))));assert.deepEqual(missing,[],"Missing HTML ids: "+missing.join(", "));});

test("service worker precaches planner, training engine and library assets",()=>{const sw=fs.readFileSync("sw.js","utf8");new Function(sw);for(const asset of ["./js/planner.js","./js/training-engine.js","./css/planner.css","./workouts.html","./js/workouts.js"])assert.ok(sw.includes(asset),"Missing offline asset: "+asset);});

test("future-dated sessions do not inflate current training load",()=>{const d=fixture();d.sessions=[{date:"2026-11-23",minutes:60,rpe:9}];const a=engine.analyse(d,today);assert.equal(a.acute,0);assert.equal(a.sessionCount,0);});
test("invalid session dates are excluded from load calculations",()=>{const d=fixture();d.sessions=[{date:"not-a-date",minutes:60,rpe:9},{date:today,minutes:30,rpe:4}];assert.equal(engine.analyse(d,today).acute,120);});
test("zero-duration sessions contribute no load",()=>{assert.equal(engine.sessionLoad({minutes:0,rpe:10}),0);});
test("recovery check-in freshness and cross-week activity relocation are guarded in planner",()=>{const js=fs.readFileSync("js/planner.js","utf8");assert.ok(js.includes("date(c.date)<plus(today(),-2)"),"stale check-ins must be ignored");assert.ok(js.includes("originalPlanKey!==targetPlanKey"),"date edits must relocate activities between week buckets");assert.ok(js.includes("data.plan[targetPlanKey].push(planned)"),"moved activity must be inserted in its destination week");});
test("planner page registers the service worker without opening the interval coach",()=>{const html=fs.readFileSync("index.html","utf8");assert.ok(html.includes('navigator.serviceWorker.register("sw.js")'));});

test("impossible calendar dates are excluded from load and recovery analysis",()=>{const d=fixture();d.sessions=[{date:"2026-02-30",minutes:60,rpe:9},{date:today,minutes:30,rpe:4}];d.checkins=[{date:"2026-11-32",fatigue:5,sleep:1,legs:1}];const a=engine.analyse(d,today);assert.equal(a.acute,120);assert.notEqual(a.status,"Recovery focus");assert.equal(a.flags,0);});

test("current-week fatigue projection includes uncompleted scheduled sport but not completed or past items",()=>{const d=fixture();d.plan={"2026-11-16":[{date:"2026-11-23",minutes:60,rpe:7,kind:"fixed"},{date:"2026-11-24",minutes:30,rpe:4,kind:"planned"},{date:"2026-11-25",minutes:90,rpe:8,kind:"fixed",completed:true},{date:"2026-11-20",minutes:45,rpe:6,kind:"fixed"}]};const a=engine.analyse(d,"2026-11-23");assert.equal(a.scheduledCount,2);assert.equal(a.scheduledMinutes,90);assert.equal(a.scheduledLoad,540);assert.equal(a.projectedWeekLoad,540);});
test("projected current-week load combines completed sessions with remaining scheduled commitments",()=>{const d=fixture();d.sessions=[{date:"2026-11-23",minutes:40,rpe:5}];d.plan={"2026-11-23":[{date:"2026-11-24",minutes:60,rpe:6,kind:"fixed"}]};const a=engine.analyse(d,"2026-11-23");assert.equal(a.currentWeekActualLoad,200);assert.equal(a.scheduledLoad,360);assert.equal(a.projectedWeekLoad,560);});

test("home readiness panel explicitly displays remaining scheduled load as a forecast, not current fatigue",()=>{const html=fs.readFileSync("index.html","utf8"),js=fs.readFileSync("js/planner.js","utf8");assert.ok(html.includes('id="scheduledLoadMessage"'));assert.ok(js.includes('$("scheduledLoadMessage").textContent=a.scheduledCount'));assert.ok(js.includes("Forecast only — not accumulated fatigue."));});
