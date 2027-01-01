import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ka_conser_theoretical_cost_prototype_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://digitalcommons.bucknell.edu/masters_theses/228/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.theoretical_min_sec_kwh_m3/1000,d.theoretical_sec_kwh_l);near(d.theoretical_min_lcow_usd_m3/1000,d.theoretical_lcow_usd_l);assert.equal(d.model_uses_latent_recovery,true);assert.equal(d.prototype_uses_latent_recovery,false);assert.equal(d.prototype_measured_sec,null);assert.equal(d.prototype_measured_lcow,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
