import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ag_dynamic_gel_recycle_boundary.json',import.meta.url),'utf8'));
const d=read(),r=d.reported,s=d.synthetic;test("paired denominator conditional",()=>{assert(Math.abs(r.yield_L_m2_d/r.yield_kg_kg-.5204545455)<1e-8);assert(Math.abs(r.yield_L_m2_d/r.collection_window_h-.229)<1e-9)});test("recyclability does not mean 100% recovery",()=>{assert(Math.abs(s.mass_recovery_fraction**s.recycle_events-.32768)<1e-9);assert(Math.abs(1-s.mass_recovery_fraction-.2)<1e-9);assert(d.actual_recovery===null)});test("process water withdrawal conditional",()=>{const w=s.process_water_L_m2_each_event/s.service_windows_between_events;assert(w===.2);assert(Math.abs(r.yield_L_m2_d-w-1.632)<1e-9);assert(d.actual_lcow===null&&d.unknown.length===5)})
