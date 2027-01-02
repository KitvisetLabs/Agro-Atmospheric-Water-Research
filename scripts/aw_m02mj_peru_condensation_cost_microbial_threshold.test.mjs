import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02mj_peru_condensation_cost_microbial_threshold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M02MJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://repositorio.upn.edu.pe/backend/api/core/bitstreams/e6cb90a3-a081-4909-97d1-ea63e84b7c4c/content");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.reported_energy_cost_pen_d/d.reported_l_d,d.conditional_pen_l);near(d.wet_cold_l_d-d.wet_warm_l_d,1.6);assert.equal(d.post_cfu_ml[0],d.source_threshold_cfu_ml);assert.ok(d.post_cfu_ml[1]<d.source_threshold_cfu_ml);assert.equal(d.matched_aliquot,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
