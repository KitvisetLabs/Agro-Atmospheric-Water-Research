import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04iz_taiwan_cloud_pop_phase_separation.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jhazmat.2025.137707");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.sample_volume_l[1]/d.sample_volume_l[0],d.volume_ratio);near(1-d.pcddf_particle_fraction,d.conditional_other_fraction);assert.equal(d.phase_total_exhaustive_confirmed,false);assert.equal(d.water_quality_pass,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
