import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rz_arkansas_paired_farm_water_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.lsuagcenter.com/~/media/system/4/3/c/9/43c923530f4f3ba8980389bc32d12656/2024%20itrc%20proceedings%20-%20finalpdf.pdf#page=50");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.field_area_ha[0]*10000,70000);assert.equal(d.field_area_ha[1]*10000,400000);assert.equal(d.max_reported_savings_pct.furrow-d.max_reported_savings_pct.zero_grade_awd,4);assert.equal(d.negative_cases_reported,true);assert.equal(d.mean_saving,null);assert.equal(d.paired_rows,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
