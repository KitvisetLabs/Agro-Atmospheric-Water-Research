import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hu_yan_lignin_interlayer_area.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/adfm.202524104");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.uptake_g_g/d.uptake_relative,1.81/1.94);near(d.outdoor_g/d.outdoor_cycles,6.615);near(d.outdoor_g/d.outdoor_ml_m2,66.15/1439.04);near(d.outdoor_g/(1+d.outdoor_gain),66.15/1.317);assert.equal(d.actual_local_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
