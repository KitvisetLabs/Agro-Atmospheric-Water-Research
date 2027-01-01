import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02km_swanson_recirculation_output_accounting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patentimages.storage.googleapis.com/ee/d9/71/a1084a10abb173/US3675442.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_new_condensate_l-d.synthetic_to_bath_l,d.conditional_external_output_l);near(d.synthetic_bath_closing_l-d.synthetic_bath_opening_l,d.synthetic_to_bath_l);assert.equal(d.actual_product_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
