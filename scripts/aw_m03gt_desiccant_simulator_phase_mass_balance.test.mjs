import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gt_desiccant_simulator_phase_mass_balance.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0960148198007769");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_adsorbed_kg-d.synthetic_desorbed_kg,d.synthetic_residual_bed_kg);near(d.synthetic_desorbed_kg*d.synthetic_condenser_fraction,d.synthetic_retained_liquid_kg);near(d.synthetic_desorbed_kg-d.synthetic_retained_liquid_kg,d.synthetic_uncondensed_vapor_kg);near(d.synthetic_retained_liquid_kg+d.synthetic_residual_bed_kg+d.synthetic_uncondensed_vapor_kg,d.synthetic_adsorbed_kg);near(d.synthetic_retained_liquid_kg/d.synthetic_adsorbed_kg,d.synthetic_capture_fraction_of_uptake);assert.equal(d.actual_liquid_kg,null);assert.equal(d.actual_solar_heat_kwh,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
