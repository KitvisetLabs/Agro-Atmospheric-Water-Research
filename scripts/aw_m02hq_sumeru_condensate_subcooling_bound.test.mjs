import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hq_sumeru_condensate_subcooling_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1051/matecconf/201819708002");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((1+d.capacity_gain)/(1-d.power_reduction),1.112/.941);assert.ok(Math.abs((1+d.capacity_gain)/(1-d.power_reduction)-(1+d.cop_gain_printed))>.01);near(d.capacity_delta_w/d.capacity_gain,300/.112);assert.equal(d.actual_net_water_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
