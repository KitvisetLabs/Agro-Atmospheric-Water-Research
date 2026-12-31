import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gm_hu_modeled_cloud_ph_rate_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://agupubs.onlinelibrary.wiley.com/doi/10.1029/2018JD029453");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_modeled_ph_per_s*d.synthetic_interval_s,d.conditional_ph_change);near(10**(-d.conditional_ph_change),d.conditional_h_activity_ratio);assert.ok(d.conditional_h_activity_ratio<1);assert.equal(d.actual_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
