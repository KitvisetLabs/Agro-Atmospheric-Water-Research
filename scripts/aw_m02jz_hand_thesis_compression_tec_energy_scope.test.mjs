import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02jz_hand_thesis_compression_tec_energy_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02JZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://digitalcommons.calpoly.edu/theses/2009/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1/d.compression_max_l_kwh,d.conditional_sec_kwh_l[0]);near(1/d.tec_max_l_kwh,d.conditional_sec_kwh_l[1]);near(d.compression_max_l_kwh/d.tec_max_l_kwh,d.conditional_ratio);assert.equal(d.wall_meter_boundary,null);assert.equal(d.actual_daily_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
