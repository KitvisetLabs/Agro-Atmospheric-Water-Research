import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03af_greenhouse_cycle_timing.json',import.meta.url),'utf8'));
test('two 24h schedules',()=>{const d=read();for(const x of [d.sunnySchedule,d.cloudySchedule])assert(x.reduce((s,v)=>s+v,0)===24);assert(d.sunnySchedule.filter((v,i)=>i%2===0).reduce((s,v)=>s+v,0)===6)});test('conditional alternating phase hurdle',()=>{const d=read();const rate=(a,i)=>a.filter((v,j)=>j%2===i).reduce((s,v)=>s+v,0);assert(rate(d.cloudySchedule,0)===8&&rate(d.cloudySchedule,1)===16);assert(rate(d.sunnySchedule,0)/rate(d.cloudySchedule,0)===.75);assert(rate(d.sunnySchedule,1)/rate(d.cloudySchedule,1)===1.125)});test('rate proxy not field demand',()=>{const d=read();assert(Math.abs(d.sunnyReleaseGgDay/6-.505)<1e-9);assert(d.cloudyActualRelease===null&&d.newWaterFraction===null&&d.actualStorage===null)})
