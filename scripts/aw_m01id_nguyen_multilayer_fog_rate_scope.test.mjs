import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01id_nguyen_multilayer_fog_rate_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01ID");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsomega.0c05776");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((1+d.four_layer_gain)/(1+d.double_layer_gain),d.conditional_four_vs_double);near(2*d.peak_rate_ml_m2_h/1000,d.conditional_peak_l_m2_2h);assert.equal(d.net_ambient_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
