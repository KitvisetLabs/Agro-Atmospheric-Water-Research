import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01x_roll_to_roll_scope.json',import.meta.url),'utf8'));
test('manufacturing versus production',()=>{const d=read(),near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(near(d.source_uptake_g_g[1]/d.source_uptake_g_g[0],3.515385));assert(near(d.reported_retention_hours/24,9.166667));assert(d.reported_retention_pct_lower===99);assert(d.reported_manufacturing_area_m2_per_day_lower===700);assert(d.source_area_cost_exact===null&&d.source_accepted_water_L_m2_day===null);assert(d.synthetic_area_cost_USD_m2/d.synthetic_target_USD_L[0]===1400);assert(d.synthetic_area_cost_USD_m2/d.synthetic_target_USD_L[1]===140);assert(d.synthetic_area_cost_USD_m2/d.synthetic_target_USD_L[0]/.5===2800);assert(d.synthetic_area_cost_USD_m2/d.synthetic_target_USD_L[1]/.5===280);assert(d.source_field_lifetime===null&&d.actual_site===null);});
