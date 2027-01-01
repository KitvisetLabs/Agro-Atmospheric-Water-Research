import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01km_tojquia_maintenance_fund_not_lcow.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2022/08/Schemenauer-Zanetta-Rosato-Carter-2016-Guatemala-for-Wroclaw-Fog-Conference.pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.source_fee_GTQ_range.forEach((v,i)=>near(v*12/d.source_fee_interval_months,d.conditional_annual_fee_GTQ[i]));near(d.source_dry_l_day_approx/d.source_area_m2,d.conditional_area_rate);assert.equal(d.actual_fee_receipts_GTQ,null);assert.equal(d.actual_lifecycle_expenditure_GTQ,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
