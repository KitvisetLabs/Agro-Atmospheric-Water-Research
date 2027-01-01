import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kl_michel_recirculation_throughput_not_capture.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://patents.google.com/patent/US4285702A/en");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_internal_air_mass_per_pass_kg*d.synthetic_pass_count,d.synthetic_internal_throughput_kg);assert.equal(d.synthetic_unique_air_kg,d.synthetic_internal_air_mass_per_pass_kg);assert.ok(d.synthetic_internal_throughput_kg>d.synthetic_unique_air_kg);near(d.synthetic_condensed_g/d.synthetic_water_release_g,d.conditional_water_recovery);assert.equal(d.actual_external_air_kg,null);assert.equal(d.actual_tank_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
