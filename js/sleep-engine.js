(function(root,factory){
"use strict";
var api=factory();
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BETTERSleepEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function suggestedRange(age){
var n=Number(age);
if(age==null||String(age).trim()===""||!Number.isFinite(n)||n<6)return null;
if(n<=12)return {min:9,max:12,source:"AASM"};
if(n<=18)return {min:8,max:10,source:"AASM"};
return {min:7,max:9,source:"AASM adult minimum plus athlete-planning range"};
}
function sleepValue(v){
if(v==null||(typeof v==="string"&&v.trim()==="")||typeof v==="boolean")return null;
var n=Number(v);
return Number.isFinite(n)&&n>=0&&n<=24?n:null;
}
function summarise(checkins,from,to,min,max){
var list=Array.isArray(checkins)?checkins:[],target=Number.isFinite(Number(min))&&min!=null&&min!==""&&Number.isFinite(Number(max))&&max!=null&&max!==""&&Number(min)<Number(max),recorded=[];
list.forEach(function(c){
if(!c||typeof c.date!=="string"||!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(c.date)||(from&&c.date<from)||(to&&c.date>to))return;var parsedDate=new Date(c.date+"T00:00:00Z");if(!Number.isFinite(parsedDate.getTime())||parsedDate.toISOString().slice(0,10)!==c.date)return;
var v=sleepValue(c.sleepHours);
if(v!==null)recorded.push({date:c.date,hours:v});
});
var total=recorded.reduce(function(n,x){return n+x.hours;},0),within=target?recorded.filter(function(x){return x.hours>=Number(min)&&x.hours<=Number(max);}).length:null;
return {recorded:recorded.length,average:recorded.length?total/recorded.length:null,within:within,percentage:target&&recorded.length?within/recorded.length*100:null,targetAvailable:target};
}
function tips(profile){
var p=profile||{},age=Number(p.age),demand=p.trainingDemand||"balanced",out=[];
if(age>=6&&age<=12)out.push("Aim for 9–12 hours per 24 hours; this is the recommended range for ages 6–12.");
else if(age>=13&&age<=18)out.push("Aim for 8–10 hours per 24 hours; this is the recommended range for teenagers.");
else if(age>=19)out.push("Adults should regularly get at least 7 hours; 7–9 hours is a practical planning range, not a strict upper limit.");
out.push("Keep wake-up and bedtime reasonably consistent, including at weekends.");
out.push("Build a calm wind-down routine and reduce bright screens before bed.");
out.push("Get natural light during the day, especially in the morning, and avoid caffeine late in the day.");
if(demand==="ambitious")out.push("With an ambitious training approach, protect enough time in bed; athletes may need more sleep when training demands rise, but there is no validated fixed extra-hours formula.");
else if(demand==="steady")out.push("Keep recovery sustainable: a harder training preference is not a reason to sacrifice sleep.");
else out.push("Keep sleep opportunity consistent across training and rest days; avoid trying to compensate for repeated short nights with one long sleep.");
out.push("If sleep problems or daytime sleepiness persist, discuss them with a healthcare professional.");
return out;
}
return {suggestedRange:suggestedRange,summarise:summarise,tips:tips};
});
