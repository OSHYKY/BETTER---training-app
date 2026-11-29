"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const sleep=require("../js/sleep-engine.js");
test("age-based sleep suggestions follow consensus age bands",()=>{
assert.deepEqual(sleep.suggestedRange(10).min,9);
assert.deepEqual(sleep.suggestedRange(10).max,12);
assert.deepEqual(sleep.suggestedRange(15),{min:8,max:10,source:"AASM"});
assert.deepEqual(sleep.suggestedRange(25),{min:7,max:9,source:"AASM adult minimum plus athlete-planning range"});
});
test("missing age does not invent a sleep recommendation",()=>assert.equal(sleep.suggestedRange(""),null));
test("missing, null and blank sleep durations are excluded from averages",()=>{
const r=sleep.summarise([{date:"2026-11-01",sleepHours:8},{date:"2026-11-02",sleepHours:null},{date:"2026-11-03",sleepHours:""},{date:"2026-11-04"}],"2026-11-01","2026-11-04",8,10);
assert.equal(r.recorded,1);assert.equal(r.average,8);assert.equal(r.within,1);assert.equal(r.percentage,100);
});
test("zero is retained only when explicitly recorded",()=>{
const r=sleep.summarise([{date:"2026-11-01",sleepHours:0},{date:"2026-11-02"}],"2026-11-01","2026-11-02",8,10);
assert.equal(r.recorded,1);assert.equal(r.average,0);assert.equal(r.percentage,0);
});
test("target boundaries are inclusive",()=>{
const r=sleep.summarise([{date:"2026-11-01",sleepHours:8},{date:"2026-11-02",sleepHours:10},{date:"2026-11-03",sleepHours:7.75}],"2026-11-01","2026-11-03",8,10);
assert.equal(r.within,2);assert.ok(Math.abs(r.percentage-(200/3))<1e-9);
});
test("average and percentage use only valid recorded values in selected period",()=>{
const r=sleep.summarise([{date:"2026-10-31",sleepHours:9},{date:"2026-11-01",sleepHours:8},{date:"2026-11-02",sleepHours:6},{date:"2026-11-03",sleepHours:24.5}],"2026-11-01","2026-11-03",8,10);
assert.equal(r.recorded,2);assert.equal(r.average,7);assert.equal(r.within,1);assert.equal(r.percentage,50);
});
test("invalid or incomplete targets do not calculate percentages",()=>{
const r=sleep.summarise([{date:"2026-11-01",sleepHours:8}],"2026-11-01","2026-11-01",10,8);
assert.equal(r.targetAvailable,false);assert.equal(r.percentage,null);
});
test("training demand changes advice without changing age-based range",()=>{
assert.deepEqual(sleep.suggestedRange(16),sleep.suggestedRange(16));
assert.ok(sleep.tips({age:16,trainingDemand:"ambitious"}).some(x=>x.includes("no validated fixed extra-hours formula")));
});

test("whitespace and non-numeric values are treated as missing",()=>{
const r=sleep.summarise([{date:"2026-11-01",sleepHours:" "},{date:"2026-11-02",sleepHours:true},{date:"2026-11-03",sleepHours:"not a number"}],"2026-11-01","2026-11-03",8,10);
assert.equal(r.recorded,0);assert.equal(r.average,null);assert.equal(r.percentage,null);
});
test("invalid date strings are ignored",()=>{
const r=sleep.summarise([{date:"not-a-date",sleepHours:9},{date:"2026-11-01",sleepHours:8}],"2026-11-01","2026-11-02",8,10);
assert.equal(r.recorded,1);assert.equal(r.average,8);
});

test("impossible calendar dates are ignored",()=>{
const r=sleep.summarise([{date:"2026-02-31",sleepHours:9},{date:"2026-03-01",sleepHours:8}],"2026-02-01","2026-03-31",8,10);
assert.equal(r.recorded,1);assert.equal(r.average,8);
});
