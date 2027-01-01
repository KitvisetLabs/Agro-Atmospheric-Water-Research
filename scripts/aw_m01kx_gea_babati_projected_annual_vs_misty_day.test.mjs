import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kx_gea_babati_projected_annual_vs_misty_day.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01KX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.gea.com/-/media/sustainability/sustainability-report-2022-de.pdf#page=63");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.projected_annual_m3*1000/d.misty_day_l[1],85);near(d.projected_annual_m3*1000/d.misty_day_l[0],170);near(d.projected_annual_m3*1000/d.area_m2/365,d.conditional_calendar_l_m2_day);assert.equal(d.measured_annual_l,null);assert.ok(d.misty_day_l[0]/d.area_m2>d.conditional_calendar_l_m2_day);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
