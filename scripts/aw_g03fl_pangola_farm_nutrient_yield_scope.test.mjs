import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fl_pangola_farm_nutrient_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/joacmu/article/download/245832/168053/846409");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.farms_by_district.reduce((a,b)=>a+b,0),12);assert.ok(d.chaiprakarn_R_DM_kg_rai>d.chaiprakarn_ST_DM_kg_rai);assert.ok(d.chaiprakarn_ST_DM_kg_rai/d.chaiprakarn_ST_nutrients_kg_rai>2*d.chaiprakarn_R_DM_kg_rai/d.chaiprakarn_R_nutrients_kg_rai);near(d.sankamphaeng_R_total_table4-d.sankamphaeng_R_total_table3,18.1);assert.equal(d.actual_crop_water_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
