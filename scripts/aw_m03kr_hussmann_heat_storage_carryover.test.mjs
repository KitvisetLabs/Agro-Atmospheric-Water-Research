import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kr_hussmann_heat_storage_carryover.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patentimages.storage.googleapis.com/aa/23/44/c8cd013c088222/US4345917.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_prior_heat_kwh*d.synthetic_store_fraction*d.synthetic_deliver_fraction,d.conditional_next_heat_kwh);near(d.synthetic_prior_heat_kwh-d.conditional_next_heat_kwh,d.conditional_loss_kwh);assert.equal(d.actual_storage_efficiency,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
