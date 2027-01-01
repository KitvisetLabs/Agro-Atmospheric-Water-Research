import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kr_cereceda_1998_season_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cda.uc.cl/wp-content/uploads/2024/02/14-FOGWATER-EL-TOFO-1997.pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.dhofar_daily_l_m2*d.dhofar_season_months*30,d.dhofar_reported_annual_l_m2);near(d.dhofar_daily_l_m2*365,d.annualized_naive_l_m2);near(d.dhofar_reported_annual_l_m2/365,d.conditional_whole_year_daily_l_m2);assert.ok(d.annualized_naive_l_m2>d.dhofar_reported_annual_l_m2);assert.equal(d.local_yield,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
