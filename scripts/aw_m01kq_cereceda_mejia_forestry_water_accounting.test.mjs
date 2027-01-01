import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kq_cereceda_mejia_forestry_water_accounting.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/12/h-Cereceda-Vilegas-Osses-Schemenauer-1998-Evaluation-of.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_plantation_need_m3/d.approx_annual_m3,d.conditional_plantation_fraction);near(d.approx_annual_m3-d.reported_plantation_need_m3,d.conditional_other_m3);near(d.reported_collectors*d.projected_area_m2_each*d.projected_rate_l_m2_day*365/1000,d.conditional_projected_m3_year);assert.equal(d.actual_qualified_delivery,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
