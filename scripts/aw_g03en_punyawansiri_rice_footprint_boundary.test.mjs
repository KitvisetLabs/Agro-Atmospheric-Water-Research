import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03en_punyawansiri_rice_footprint_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03EN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ph02.tci-thaijo.org/index.php/jtir/article/view/241444");});
test('source arithmetic and negative controls',()=>{d.water_footprint_m3_t.slice(0,2).forEach((v,i)=>{near(1-v/d.water_footprint_m3_t[2],d.conditional_relative_WF_decrease[i]);near(d.water_footprint_m3_t[2]-v,d.conditional_WF_diff_L_kg[i]);});assert.equal(d.actual_metered_requirement_L,null);assert.equal(d.actual_aw_supply_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
