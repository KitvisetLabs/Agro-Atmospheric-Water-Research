import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ba_tec_paid_time_cost_crossover.json',import.meta.url),'utf8'));
test('crossover arithmetic',()=>{const d=read(),a=d.a,b=d.b,p=d.toy_tariff_usd_kwh/1000;const f=p*(a.volume_ml*b.energy_wh-b.volume_ml*a.energy_wh)/(b.volume_ml-a.volume_ml);assert(Math.abs(f-d.threshold_usd_hour)<1e-12)});test('ranking reverses',()=>{const d=read(),p=d.toy_tariff_usd_kwh/1000;const C=(r,f)=>(f+r.energy_wh*p)/r.volume_ml;assert(C(d.a,0)<C(d.b,0));assert(C(d.a,.005)>C(d.b,.005));assert(Math.abs(C(d.a,d.threshold_usd_hour)-C(d.b,d.threshold_usd_hour))<1e-12)});test('conditional inputs',()=>{const d=read();assert(d.actual_tariff===null);assert(d.actual_fixed_cost===null);assert(d.actual_accepted_fraction===null)})
