import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ao_dual_accepted_cost_crossover.json',import.meta.url),'utf8'));
test("common fixed threshold recomputed",()=>{const d=read(),r=d.reported,t=d.toy;const a=r.single_l*t.single_acceptance,b=r.dual_l*t.dual_acceptance,e1=r.single_l*r.single_sec*t.electricity_usd_kwh,e2=r.dual_l*r.dual_sec*t.electricity_usd_kwh;assert(Math.abs((a*e2-b*e1)/(b-a)-t.same_daily_fixed_cost_threshold)<1e-8)});test("conditional crossover",()=>{const d=read(),r=d.reported,t=d.toy;const cost=(F,L,S,q)=>(F+L*S*t.electricity_usd_kwh)/(L*q);assert(cost(0,r.single_l,r.single_sec,1)<cost(0,r.dual_l,r.dual_sec,.5));assert(cost(20,r.single_l,r.single_sec,1)>cost(20,r.dual_l,r.dual_sec,.5))});test("unmeasured economics held",()=>{const d=read();assert(d.actual_fixed_cost===null&&d.actual_treatment===null&&d.actual_acceptance===null)});
