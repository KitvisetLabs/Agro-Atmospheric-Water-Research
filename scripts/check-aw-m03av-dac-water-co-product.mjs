import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03av_dac_water_co_product.json',import.meta.url),'utf8'));
const d=read(),r=d.reported;test("solar heat is not zero energy",()=>{assert(Math.abs(r.water_L_m2_d*r.energy_kwh_per_L-5.1353)<1e-9);assert(r.energy_kwh_per_L>0)});test("conditional carbon release is not storage",()=>{assert(Math.abs(r.co2_uptake_mmol_g*r.co2_desorption_fraction-1.9872)<1e-9);assert(Math.abs(r.co2_uptake_mmol_g*r.co2_desorption_fraction*d.synthetic.co2_molar_mass_g_mol-87.456672)<1e-8);assert(d.actual_carbon_removal===null)});test("hypothetical allocation not measured energy reduction",()=>{assert(r.energy_kwh_per_L*.5===2.885);assert(r.energy_kwh_per_L*1===5.77);assert(d.synthetic.paired_adsorption_desorption_assumed)});test("no actual carbon or water cost",()=>{assert(d.actual_water_lcow===null);assert(d.unknown.length===5)})
