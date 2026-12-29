import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ak_folded_mesh_material_denominator.json',import.meta.url),'utf8'));
test('projected versus ideal same-material denominator',()=>{const d=read(),l=d.lab,r=d.result;assert(Math.abs(Math.sin(l.angle_deg*Math.PI/360)-d.scenario.equal_material_ideal_projected_factor)<1e-10);l.flat_pct.forEach((x,i)=>{assert(Math.abs(l.folded_pct[i]/x-r.ratio_projected[i])<1e-10);assert(Math.abs(r.ratio_projected[i]*d.scenario.equal_material_ideal_projected_factor-r.ratio_material[i])<1e-10)});assert(r.ratio_projected.every(x=>x>1)&&r.ratio_material[0]>1&&r.ratio_material[1]<1&&r.ratio_material[2]<1);});
test('constant generated flux varies LWC with wind and no local promotion',()=>{const d=read();assert(d.lab.nominal_flux_g_s_m2/1===d.result.LWC_g_m3_at_1_and_4[0]);assert(d.lab.nominal_flux_g_s_m2/4===d.result.LWC_g_m3_at_1_and_4[1]);assert(!d.scenario.actual_source_area_match_verified&&Object.values(d.gates).every(x=>!x));});
