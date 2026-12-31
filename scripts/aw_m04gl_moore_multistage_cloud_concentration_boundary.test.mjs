import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04gl_moore_multistage_cloud_concentration_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04GL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1352231003010835");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_max_min_ratio[1]/d.source_max_min_ratio[0],d.ratio_of_ratios);d.synthetic_max_mg_l.forEach((v,i)=>near(d.synthetic_min_mg_l*(1-d.synthetic_high_volume_fraction)+v*d.synthetic_high_volume_fraction,d.synthetic_pooled_mg_l[i]));assert.equal(d.actual_paired_assay,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
