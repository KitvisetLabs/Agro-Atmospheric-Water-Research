import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jr_munger_urban_fog_lead_lower_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://authors.library.caltech.edu/records/eg5ah-q0674");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lead_reported_over_mmolar*d.lead_atomic_mass_g_mol,d.lead_lower_bound_mg_l);near(d.iron_reported_over_mmolar*d.iron_atomic_mass_g_mol,d.iron_lower_bound_mg_l);assert.equal(d.lead_bound_inclusive,false);assert.equal(d.actual_sample_cooccurrence,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
