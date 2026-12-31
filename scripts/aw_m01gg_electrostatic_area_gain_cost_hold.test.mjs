import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gg_electrostatic_area_gain_cost_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.elstat.2018.10.009");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.assumed_SFC_efficiency*(1+d.reported_area_rate_gain_fraction),.32);near(d.synthetic_base_capture_L*(1+d.reported_area_rate_gain_fraction),16);near(d.synthetic_base_cost/d.synthetic_base_capture_L,16/16);assert.equal(d.accepted,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
