import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kv_becze_capacity_efficiency_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US9039816B2/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_removed_kg/d.synthetic_air_water_exposed_kg,d.synthetic_fraction_removed);near(d.synthetic_air_water_exposed_kg/d.synthetic_removed_kg,d.synthetic_inverse_ratio);near(d.synthetic_removed_kg/d.synthetic_dry_sorbent_kg,d.synthetic_capacity_kg_kg);assert.equal(d.actual_capacity,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
