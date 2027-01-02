import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lr_savonius_artificial_fog_area_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://garuda.kemdiktisaintek.go.id/documents/detail/5319736");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.n_collectors*d.savonius_area_cm2/10000,d.conditional_total_nominal_area_m2);near(d.collected_g/d.test_h/d.conditional_total_nominal_area_m2,d.conditional_g_m2_h);assert.equal(d.observed_natural_fog_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
