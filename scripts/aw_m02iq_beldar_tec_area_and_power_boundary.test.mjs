import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02iq_beldar_tec_area_and_power_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://mail.irjet.com/archives/V8/i6/IRJET-V8I6819.pdf#page=1");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_input_w/d.reported_ml_h,d.conditional_kwh_l);near(d.reported_ml_h/1000/d.reported_condensation_area_m2,d.conditional_l_m2_h);near(1000/d.reported_ml_h,d.conditional_1l_h);assert.equal(d.actual_wall_scope,null);assert.equal(d.actual_qualified_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
