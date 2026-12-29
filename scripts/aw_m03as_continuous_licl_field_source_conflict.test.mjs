import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03as_continuous_licl_field_source_conflict.json',import.meta.url),'utf8'));
test('section conflict and nonconstant normalization',()=>{const{facts:f,derived:d}=read();assert(d.summer_ratio>2.5&&d.autumn_ratio<2);assert(Math.abs(d.summer_ratio-f.abstract_summer_L_m2_day/f.body_summer_L_m2_day)<1e-12);assert(d.abstract_seasonal_drop>.28&&d.body_seasonal_drop<.06);assert(Math.abs(d.thermal_efficiency_pp_change-30.1)<1e-9)});
test('conditional effective hours cannot resolve field source',()=>{const{facts:f,derived:d,gates:g}=read();assert(d.effective_hours_abstract[0]>16&&d.effective_hours_body[0]<7);assert(!f.full_text_available&&f.specific_area_basis===null);assert(Object.values(g).every(v=>!v))});
