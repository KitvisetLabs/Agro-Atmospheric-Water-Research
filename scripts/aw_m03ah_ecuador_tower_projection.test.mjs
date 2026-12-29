import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ah_ecuador_tower_projection.json',import.meta.url),'utf8'));
test('demand and expansion arithmetic',()=>{const d=read(),sum=d.table2_crop_m3.reduce((a,b)=>a+b,0);assert(Math.abs(sum-d.table7_demand_m3_year)<1e-8);assert(d.text_demand_m3_year-d.table7_demand_m3_year===3000);assert(Math.abs(d.conclusion_supply_m3_year-d.table7_demand_m3_year-d.conclusion_surplus_m3)<1e-8);assert(Math.abs(d.table7_unit_yield_m3_year*d.planned_units-d.conclusion_supply_m3_year-.24)<1e-8);});
test('conditional repeat-peak envelope',()=>{const d=read(),v=d.reported_tower_L_day[1]*d.planned_units*365/1000;assert(v===1401.6);assert(Math.abs(v/d.table7_demand_m3_year-.05353721478140498)<1e-10);assert(Math.abs(d.table7_unit_yield_m3_year*1000/(365*d.reported_tower_L_day[1])-18.962671232876712)<1e-10);assert(d.actual_local_L===null&&d.actual_field_year===null&&d.actual_accepted_L===null&&d.actual_lifetime_cost===null);});
