import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ls_chitosan_component_mass_saturation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M03LS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://researchportal.hkust.edu.hk/en/publications/an-atmospheric-water-harvester-with-fast-and-energy-saving-water-/");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.chitosan_uptake_g_g/d.saturation_days,d.conditional_daily_component_uptake);near(d.chitosan_uptake_g_g*d.reported_recovery_fraction_approx,d.conditional_recovered_g_g_chitosan);assert.equal(d.composite_mass_basis,null);assert.equal(d.energy_metered,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
