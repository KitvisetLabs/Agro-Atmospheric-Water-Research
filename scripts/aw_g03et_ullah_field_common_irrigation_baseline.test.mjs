import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03et_ullah_field_common_irrigation_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03ET");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.cambridge.org/core/journals/experimental-agriculture/article/abs/effects-of-establishment-method-and-water-management-on-yield-and-water-productivity-of-tropical-lowland-rice/D31CDE07B7648227C2CC3584B19844B6");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_common_TP_CF_L*(1-d.AWD15_saving_TP),74);near(d.synthetic_common_TP_CF_L*(1-d.AWD15_saving_DDS),68);near((74-68)/74,6/74);near((1+d.RD57_DDS_yield_advantage)/(1+d.RD57_DDS_WP_advantage),1.5/1.9);assert.equal(d.local_qualified_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
