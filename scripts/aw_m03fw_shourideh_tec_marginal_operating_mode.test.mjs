import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fw_shourideh_tec_marginal_operating_mode.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03FW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.tsep.2018.02.015");});
test('source arithmetic and negative controls',()=>{const s=d.synthetic;near(s.low_energy/s.low_L,1);near(s.high_energy/s.high_L,2);near(Math.min(s.high_L,s.demand_L)-Math.min(s.low_L,s.demand_L),s.increment_no_baseline_L);near((s.high_energy-s.low_energy)/s.increment_no_baseline_L,s.increment_energy_per_L);assert.equal(Math.min(s.high_L+s.baseline_L,s.demand_L)-Math.min(s.low_L+s.baseline_L,s.demand_L),s.increment_with_baseline_L);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
