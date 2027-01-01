import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kt_fog_chloride_interference_upper_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KT");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/12/h-Jacob-1985.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fictional_collected_g/d.source_collection_assumption,d.conditional_air_water_g);near(d.fictional_chloride_upper_umol_l*d.fictional_sample_l,d.conditional_chloride_upper_umol);assert.equal(d.actual_chloride,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
