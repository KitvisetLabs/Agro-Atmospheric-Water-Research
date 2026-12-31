import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fu_rice_nursery_water_depth_scale.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/agkasetkaj/article/download/261950/178960/1053619");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.regimes*d.varieties*d.replicates,32);near((d.water_m3_rai[0]-d.water_m3_rai[1])/d.water_m3_rai[0],.31227106227106227);near((d.water_m3_rai[0]-d.water_m3_rai[2])/d.water_m3_rai[0],.3305860805860806);near((d.water_m3_rai[0]-d.water_m3_rai[3])/d.water_m3_rai[0],.4249084249084249);near(d.water_m3_rai[2]*Math.PI*(d.diameter_m/2)**2/d.rai_m2,1462*Math.PI*.16/1600);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
