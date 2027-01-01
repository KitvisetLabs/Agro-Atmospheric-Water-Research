import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pb_whitney_1969_pangola_rainfall_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PB");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ctahr.hawaii.edu/oc/freepubs/pdf/DP-28.pdf#page=39");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_annual_rainfall_cm*10,d.conditional_gross_rainfall_mm);near(d.conditional_gross_rainfall_mm*1600,d.conditional_gross_rain_l_rai);near(d.source_high_dm_kg_ha_year/d.source_control_dm_kg_ha_year,d.conditional_yield_ratio);assert.equal(d.actual_applied_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
