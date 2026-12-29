import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bc_horus_hvac_energy_allocation.json',import.meta.url),'utf8'));
test('extrapolation discrepancy scope',()=>{const d=read(),mean=d.daily_month_case_l.reduce((a,b)=>a+b,0)/4;assert(Math.abs(mean*d.units-5982.5025)<1e-7);assert(Math.abs(mean*d.units-d.projected_l_day)>4.8)});test('conditional allocated energy',()=>{const d=read(),e=d.total_power_kw*d.hours_per_day/d.projected_l_day;assert(e>.276&&e<.277);assert(e*.1>.0276&&e*.1<.0277);assert(d.actual_allocated_energy===null)});test('not actual supply',()=>{const d=read();assert(d.actual_building_meter_l===null);assert(d.actual_accepted_cost===null);assert(d.days_per_week===6)})
