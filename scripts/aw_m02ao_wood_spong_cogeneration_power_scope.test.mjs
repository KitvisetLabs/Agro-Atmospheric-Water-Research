import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ao_wood_sponge_cogeneration_power_scope.json',import.meta.url),'utf8'));
test('distinct open/short and peak density power roles',()=>{const{facts:f,derived:d}=read();assert(Math.abs(d.open_short_product_W-2.709e-6)<1e-12);assert(Math.abs(d.linear_source_model_peak_W-.67725e-6)<1e-12);assert(Math.abs(d.peak_density_24h_ceiling_Wh_m2-.0696)<1e-12);assert(Math.abs(d.peak_density_8h_ceiling_Wh_m2-.0232)<1e-12);assert(d.conditional_peak_power_to_solar_ratio<.000003)});
test('no paired energy or water claims',()=>{const{facts:f,gates:g}=read();assert(f.condensate_cycles===5&&f.paired_field_energy_Wh===null&&f.paired_water_kg===null);assert(Object.values(g).every(v=>!v))});
