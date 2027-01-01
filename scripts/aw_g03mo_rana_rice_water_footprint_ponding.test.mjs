import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mo_rana_rice_water_footprint_ponding.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://wse.hhu.edu.cn/en/article/doi/10.1016/j.wse.2025.09.004");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.aman_water_footprint_l_kg[2]-d.aman_water_footprint_l_kg[0],136);near(136/1360,.1);near(d.boro_water_footprint_l_kg[2]-d.boro_water_footprint_l_kg[0],664);near((d.boro_water_footprint_l_kg[2]-d.boro_water_footprint_l_kg[0])/d.boro_water_footprint_l_kg[2],d.conditional_boro_reduction);assert.equal(d.actual_irrigation_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
