import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ai_dew_wiping_cost.json',import.meta.url),'utf8'));
test('paired raw field coverage and correct denominator',()=>{const d=read(),f=d.field,r=d.results,a=f.reported_total_mm;assert(f.analyzed_nights===54&&f.dew_nights-f.analyzed_nights===16&&f.calendar_days_methods!==f.calendar_days_caption);assert(Math.abs((a.sandblast_wiped-a.sandblast)*f.foil_m2-r.incremental_L_same_surface)<1e-9);assert(Math.abs((a.sandblast_wiped-a.standard)*f.foil_m2-r.incremental_L_best_unwiped)<1e-9);assert(Math.abs((a.sandblast_wiped/a.standard-1)*100-r.gain_best_pct)<1e-8);assert(a.sandblast!==f.sandblast_prose_mm);});
test('hypothetical marginal economics, no quality promotion',()=>{const d=read(),r=d.results,s=d.scenario;d.field.estimated_daily_Wh.forEach((w,i)=>{const e=w*s.days/1000;assert(Math.abs(e-r.energy_kWh[i])<1e-10);assert(Math.abs(r.incremental_L_best_unwiped*s.value_THB_L-e*s.electricity_THB_kWh-r.allowance_THB[i])<1e-9)});assert(r.allowance_THB[0]>0&&r.allowance_THB[3]<0&&Object.values(d.gates).every(x=>x===false));});
