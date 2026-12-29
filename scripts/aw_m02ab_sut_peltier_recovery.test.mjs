import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ab_sut_peltier_recovery.json',import.meta.url),'utf8'));
test('model overstates all five observations',()=>{const d=read(),s=a=>a.reduce((x,y)=>x+y,0);assert(d.measured_mL.every((x,i)=>x<d.computed_mL[i]));assert(Math.abs(s(d.measured_mL)-88.7)<1e-10);assert(Math.abs(s(d.computed_mL)-138.28)<1e-10);assert(Math.abs(s(d.measured_mL)/s(d.computed_mL)-.641452126120914)<1e-10);});
test('conditional equal cost and extrapolation conflict',()=>{const d=read(),s=d.measured_mL.reduce((x,y)=>x+y,0);assert(Math.abs(d.reported_best_cost_THB_per_run/.0249-65.02409638554217)<1e-10);assert(Math.abs(5*d.reported_best_cost_THB_per_run/(s/1000)-91.26832018038331)<1e-10);assert(Math.abs(Math.max(...d.measured_mL)*24/d.duration_h-199.2)<1e-10);assert(d.reported_daily_best_extrapolated_mL!==199.2);assert(d.actual_local_L===null&&d.actual_accepted_water===null&&d.actual_metered_paid_energy_each===null&&d.actual_current_cost===null);});
