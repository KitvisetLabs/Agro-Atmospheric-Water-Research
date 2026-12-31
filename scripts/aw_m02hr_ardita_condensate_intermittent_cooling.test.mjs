import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hr_ardita_condensate_intermittent_cooling.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1088/1742-6596/953/1/012059");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.condensate_ml_min[0]*60/1000,.96);near(d.condensate_ml_min[1]*60/1000,1.20);near((1+d.cooling_capacity_gain)/(1-d.compressor_power_reduction),1.04/.97);assert.equal(d.actual_outlet_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
