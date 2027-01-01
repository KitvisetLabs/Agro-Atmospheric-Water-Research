import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ja_hu_lushan_size_resolved_ion_medians.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://html.rhhz.net/qxxb_cn/html/2019034.htm");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.stage_samples.reduce((a,b)=>a+b,0),73);near(d.stage_median_tic_ueq_l[2]/d.stage_median_tic_ueq_l[0],d.small_large_tic_ratio);near(10**(d.stage_median_pH[0]-d.stage_median_pH[2]),d.small_large_median_h_activity_ratio);assert.ok(d.stage_median_ec_us_cm[1]<d.stage_median_ec_us_cm[0]);assert.equal(d.qualified_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
