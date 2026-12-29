import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01as_fog_harp_onset_event.json',import.meta.url),'utf8'));
const d=read(),r=d.reported,s=d.synthetic;const t=s.baseline_onset_min,t2=t*(1-r.onset_reduction),v=(T,u)=>Math.max(0,T-u);test("distinct source gains not compounded",()=>{assert(Math.abs(1+r.overall_gain-1.35)<1e-9);assert(Math.abs((1+r.same_harp_gain)*(1+r.overall_gain)-1.6605)<1e-9);assert(d.reported.lab_fog.includes("generator"))});test("onset-only event comparison",()=>{assert(Math.abs(t2-8.4)<1e-9);assert(v(5,t)===0&&v(5,t2)===0);assert(v(9,t)===0&&v(9,t2)>0);assert(Math.abs(v(15,t2)/v(15,t)-1.32)<1e-9);assert(Math.abs(v(60,t2)/v(60,t)-1.032)<1e-9)});test("actual rates and field cost not inferred",()=>{assert(d.actual_lcow===null&&d.unknown.length===5)})
