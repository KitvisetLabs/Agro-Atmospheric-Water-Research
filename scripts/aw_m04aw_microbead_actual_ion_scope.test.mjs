import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04aw_microbead_actual_ion_scope.json',import.meta.url),'utf8'));
test('paired mean recovery',()=>{const d=read();assert(Math.abs(d.mean_collected_g_g/d.mean_released_g_g-d.conditional_liquid_recovery)<1e-12);assert(d.mean_collected_g_g<d.mean_released_g_g)});test('outdoor absolute versus indoor normalized',()=>{const d=read();assert(d.outdoor_collected_g/d.outdoor_cycles===1.364);assert(d.outdoor_area_normalized_l_m2_day<d.indoor_capacity_l_m2_day)});test('limited ion panel not accepted',()=>{const d=read();assert(d.ion_panel.length===5&&d.actual_accepted_l===null&&d.actual_microbiology===null&&d.actual_complete_water_quality===null)});
