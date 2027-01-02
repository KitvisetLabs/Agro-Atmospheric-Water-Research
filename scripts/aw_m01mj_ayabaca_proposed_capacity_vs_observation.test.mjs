import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01mj_ayabaca_proposed_capacity_vs_observation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01MJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://alicia.concytec.gob.pe/vufind/Record/RUMP_e66c2775bd472641f722a5e99373e5b0");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.zones,3);near(d.source_proposed_capex_pen/d.source_proposed_capacity_l_m2_d,d.conditional_capex_per_nameplate);assert.ok(d.source_best_l!==d.source_proposed_capacity_l_m2_d);assert.equal(d.actual_capacity_l_m2_d,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
