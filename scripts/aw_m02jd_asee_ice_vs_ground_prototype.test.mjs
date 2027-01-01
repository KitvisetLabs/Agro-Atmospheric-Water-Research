import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jd_asee_ice_vs_ground_prototype.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://peer.asee.org/board-133-the-design-implementation-and-lessons-learned-of-an-atmospheric-water-generator-device.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.measured_ice_l_h/d.model_l_h,d.conditional_rate_ratio);near(d.air_c-d.ice_proxy_c,d.nominal_temperature_difference_c);assert.equal(d.matched_test,null);assert.equal(d.actual_ground_performance,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
