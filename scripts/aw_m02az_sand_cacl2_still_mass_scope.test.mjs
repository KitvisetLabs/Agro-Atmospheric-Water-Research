import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02az_sand_cacl2_still_mass_scope.json',import.meta.url),'utf8'));
test('conditional unpaired mass',()=>{const d=read();assert(Math.abs(d.evap_ml_m2-d.uptake_ml_m2-237.65)<1e-9);assert(d.liquid_ml_m2[0]/d.evap_ml_m2>.617&&d.liquid_ml_m2[1]/d.evap_ml_m2<.711);assert(d.actual_paired_recovery===null)});test('conditional solar input',()=>{const d=read(),e=d.evap_solar_mj_m2/3.6;assert(Math.abs(e-7.075)<1e-10);assert(e/(d.liquid_ml_m2[1]/1000)>10.96&&e/(d.liquid_ml_m2[0]/1000)<12.61)});test('source scope',()=>{const d=read();assert(d.study_days===5);assert(d.actual_accepted_lcow===null);assert(d.source_peak_eff_pct===24.6)})
