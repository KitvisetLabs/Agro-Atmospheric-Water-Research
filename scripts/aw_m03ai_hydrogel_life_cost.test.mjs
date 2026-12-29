import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ai_hydrogel_life_cost.json',import.meta.url),'utf8'));
test('material release versus device production',()=>{const d=read();assert(Math.abs(d.approx_desorbed_kg_m2_material/d.cycle_days-5.208333333333333)<1e-10);assert(d.cycles/d.cycle_days===2);assert(d.actual_condensed_water===null&&d.actual_device_area_ratio===null);});
test('conditional hardware only floor and cost target',()=>{const d=read(),v=d.model_device_years*365*d.model_L_device_m2_day;assert(v===14600);assert(Math.abs(50/v-.003424657534246575)<1e-10);assert(Math.abs(250/v-.017123287671232876)<1e-10);assert(v*.01===146);assert(v*.5*.01===73);assert(250/v>.01);assert(d.actual_lifetime===null&&d.actual_local_L===null&&d.actual_full_cost===null);});
