import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hc_shen_cloud_aerosol_acidity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.scitotenv.2024.171775");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cloud_ph-d.aerosol_ph,4.4);near(10**(d.cloud_ph-d.aerosol_ph),10**4.4);near(d.cloud_diacids_ug_l/1000,1.2374);near(d.cloud_diacids_ug_l*d.synthetic_volume_l/1000,6.187);assert.equal(d.local_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
