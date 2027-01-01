import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03km_groth_patent_gravity_energy_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4146372A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_water_mass_kg*d.gravity_m_s2*d.synthetic_elevation_drop_m/d.joule_per_kwh,d.ideal_potential_energy_kwh);near(d.ideal_potential_energy_kwh*d.synthetic_realization_fraction,d.conditional_recovered_kwh);assert.ok(d.conditional_recovered_kwh<d.ideal_potential_energy_kwh);assert.equal(d.actual_head_m,null);assert.equal(d.actual_net_power,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
