import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ag_hybrid_lca_origin.json',import.meta.url),'utf8'));
test('area and functional-unit arithmetic',()=>{const d=read();assert(Math.abs(d.reported_L_day/d.reported_area_m2-10.8)<1e-10);assert(Math.abs(d.reported_plus_minus/d.reported_area_m2-1.2)<1e-10);let v=d.model_functional_unit_L_m2_day*365*d.model_years;assert(v===36500);assert(Math.abs(d.model_GWP_kg_m2/(v/1000)-.4767123287671233)<1e-10);assert(Math.abs(d.model_sorbent_USD_m2/v-.0011506849315068494)<1e-10);assert(Math.abs(d.model_GWP_kg_m2/(v/2000)-.9534246575342466)<1e-10);});
test('regeneration not whole energy',()=>{const d=read();assert(Math.abs(d.reported_regeneration_MJ_kg/3.6-.4722222222222222)<1e-10);assert(d.actual_new_air_fraction===null&&d.actual_local_L===null&&d.actual_lifetime===null&&d.actual_quality===null&&d.actual_full_cost===null);});
