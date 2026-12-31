import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gp_fog_periodic_vibration_incremental_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2590123025046614");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.max_relative_improvements.forEach((v,i)=>near(v*d.synthetic_baseline_l,d.synthetic_increment_l[i]));near(d.synthetic_continuous_wh*(1-d.reported_periodic_energy_reduction_vs_continuous),d.synthetic_periodic_wh);assert.equal(d.actual_net_increment_l,null);assert.equal(d.actual_energy_increment_wh,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
