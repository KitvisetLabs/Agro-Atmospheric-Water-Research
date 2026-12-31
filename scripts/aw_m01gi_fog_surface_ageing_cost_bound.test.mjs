import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gi_fog_surface_ageing_cost_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.mne.2023.100236");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.peak_kg_m2_h*(1-d.reported_efficiency_drop_fraction),1.364);near(1/(1-d.reported_efficiency_drop_fraction),2.5);assert.equal(d.age_days,30);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
