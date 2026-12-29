import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01l_mof_desert.json',import.meta.url),'utf8'));
const near=(a,b,t=1e-8)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t);
test('reported recent MOF desert vs lab and differing normalizations',()=>{
 const x=read(),r=x.e050,d=x.derived;
 near(r.field_normalized_mL_kg_day/r.lab_normalized_mL_kg_day,d.field_to_lab_normalized_ratio);
 near(r.field_total_mL_day/r.lab_total_mL,d.field_to_lab_reported_absolute_ratio);
 near(r.lab_total_mL/r.lab_normalized_mL_kg_day,d.lab_implied_active_mass_kg);
 near(r.field_total_mL_day/r.field_normalized_mL_kg_day,d.field_implied_active_mass_kg);
 near(r.field_plusminus_mL_day/r.field_total_mL_day,d.field_absolute_plusminus_fraction);
 assert(d.field_implied_active_mass_kg!==d.lab_implied_active_mass_kg);
 assert(x.actual_full_energy_boundary===null&&x.actual_material_cost===null);
});
test('different climate and manual operation, no universal normalized ranking',()=>{
 const x=read(),r=x.e051;
 near(r.source_area_yield_g_m2_day/r.previous_device_area_yield_g_m2_day,x.derived.previous_area_relative_ratio);
 assert(x.e050.field_normalized_mL_kg_day>r.death_valley_g_kg_day_range[0]);
 assert(x.e050.field_normalized_mL_kg_day<r.death_valley_g_kg_day_range[1]);
 assert(x.actual_matched_site_comparison===null&&x.actual_local_quality===null&&x.actual_LCOW===null);
});
