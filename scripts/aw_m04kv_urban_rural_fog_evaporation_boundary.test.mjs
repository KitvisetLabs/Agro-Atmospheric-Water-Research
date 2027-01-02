import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kv_urban_rural_fog_evaporation_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://authors.library.caltech.edu/records/5btvd-n9130");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_retained_solute_mg/d.synthetic_initial_water_l,d.synthetic_initial_mg_l);near(d.synthetic_retained_solute_mg/d.synthetic_remaining_water_l,d.synthetic_final_mg_l);near(d.synthetic_final_mg_l/d.synthetic_initial_mg_l,d.synthetic_factor);assert.equal(d.source_ionic_concentrations,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
