import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ib_rajaram_fog_combined_gain_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.colsurfa.2016.08.034");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((1+d.coat_gain)*(1+d.geometry_gain),d.conditional_multiplicative);near(d.conditional_multiplicative-d.reported_combined_ratio,d.ratio_residual);assert.equal(d.actual_flux,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
