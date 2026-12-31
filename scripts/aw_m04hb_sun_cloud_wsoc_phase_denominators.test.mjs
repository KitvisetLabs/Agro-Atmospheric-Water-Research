import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hb_sun_cloud_wsoc_phase_denominators.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1029/2023JD040355");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cloud_mg_c_l[0]*d.synthetic_liquid_l,31.35);near(d.cloud_mg_c_l[1]*d.synthetic_liquid_l,42.7);assert.equal(d.raw_dataset_retrieved,false);assert.equal(d.local_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
