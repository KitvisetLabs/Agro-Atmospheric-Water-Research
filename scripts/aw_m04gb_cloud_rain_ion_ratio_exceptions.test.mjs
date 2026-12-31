import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gb_cloud_rain_ion_ratio_exceptions.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s11356-024-34793-7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(10**(d.rain_weighted_ph-d.cloud_weighted_ph),d.ph_proxy_ratio);assert.notEqual(d.cloud_rain_ammonium_ratio,d.cloud_rain_total_ionic_ratio_approx);assert.notEqual(d.cloud_rain_bicarbonate_ratio,d.cloud_rain_total_ionic_ratio_approx);assert.equal(d.actual_complete_quality,null);assert.equal(d.actual_eligible_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
