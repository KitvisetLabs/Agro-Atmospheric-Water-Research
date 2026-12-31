import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03em_blunt_jones_pangola_leaf_stress_gate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1071/EA9800556");});
test('source arithmetic and negative controls',()=>{d.synthetic_Ep_mm.forEach((v,i)=>{near(Math.max(d.source_net_pan_Ep_zero_mm-v,0),d.synthetic_index_M_mm[i]);near(d.synthetic_index_M_mm[i]/d.source_net_pan_Ep_zero_mm,d.synthetic_index_fraction[i]);});assert.equal(d.trial_periods*d.period_months,6);assert.equal(d.actual_soil_water_L,null);assert.equal(d.actual_irrigation_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
