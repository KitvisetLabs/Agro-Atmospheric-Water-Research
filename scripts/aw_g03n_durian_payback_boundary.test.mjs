import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03n_durian_payback_boundary.json',import.meta.url),'utf8'));
test('historical water-only payback is not source projection',()=>{const d=read(),v=d.reported_annual_L_approx,p=d.source_comparator_THB_per_1000_L.map(x=>x/1000),benefit=p.map(x=>x*v);assert(benefit[0]===140&&benefit[1]===350);assert(Math.abs(d.material_THB/benefit[1]-12.857142857142858)<1e-11);assert(Math.abs(d.material_THB/benefit[0]-32.142857142857146)<1e-11);assert(d.material_THB/3-benefit[1]===1150);assert(d.material_THB/2.5-benefit[0]===1660);});
test('field volume and cost conditions',()=>{const d=read();assert(d.field_days*d.field_mean_L_day===171);assert(Math.abs(365*d.field_mean_L_day-693.5)<1e-10);assert(4500/(700*.5*.5)>4500/(700*.5));assert(d.actual_water_displacement_fraction===null&&d.actual_labor_savings===null&&d.actual_lifetime===null&&d.actual_lcOW===null&&d.actual_local_L===null);});
