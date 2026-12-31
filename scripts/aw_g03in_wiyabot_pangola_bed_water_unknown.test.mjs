import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03in_wiyabot_pangola_bed_water_unknown.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li04.tci-thaijo.org/index.php/IJAT/article/download/5964/632/37161#page=3");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.bed_m[0]*d.bed_m[1],12);near(d.stolon_kg_rai[0]*12/d.rai_m2,1.5);near(d.stolon_kg_rai[1]*12/d.rai_m2,1.875);assert.equal(d.actual_water_depth_mm,null);assert.equal(d.actual_awg_increment,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
