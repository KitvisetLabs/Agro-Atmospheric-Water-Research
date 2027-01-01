import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ky_akkad_2011_conditioning_service_cost.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02KY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/USRE42907");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_collection_energy_cost/d.synthetic_raw_l,d.synthetic_raw_cost_per_l);near((d.synthetic_collection_energy_cost+d.synthetic_conditioning_cost)/d.synthetic_eligible_dispatch_l,d.synthetic_full_cost_per_dispatch_l);assert.ok(d.synthetic_full_cost_per_dispatch_l>d.synthetic_raw_cost_per_l);assert.equal(d.actual_conditioning_cost,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
