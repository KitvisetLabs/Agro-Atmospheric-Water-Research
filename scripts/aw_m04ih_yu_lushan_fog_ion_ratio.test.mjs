import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ih_yu_lushan_fog_ion_ratio.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/wp-content/uploads/2023/07/i-Yu-2001-Useful-The-collection-effect.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.fog_1989_nh4_ueq_l/d.rain_nh4_ueq_l,d.recomputed_nh4_ratio);near(d.fog_1989_no3_ueq_l/d.rain_no3_ueq_l,d.recomputed_no3_ratio);assert.ok(Math.abs(d.source_nh4_ratio-d.recomputed_nh4_ratio)>.4);assert.equal(d.actual_qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
