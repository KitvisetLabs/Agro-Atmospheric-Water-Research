import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fi_tarigan_psys_unit_conflict.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.24127/armatur.v4i1.3432");});
test('source arithmetic and negative controls',()=>{d.yield_ml_h.forEach((v,i)=>{near(v/d.power_W,d.actual_dimensional_ml_Wh[i]);near(d.power_W/v,d.conditional_sec_kWh_L[i]);});near(d.yield_ml_h[2]-d.prose_peak,.1);near(d.conclusion_alt_velocity-d.v_m_s[1],.02);assert.equal(d.actual_wall_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
