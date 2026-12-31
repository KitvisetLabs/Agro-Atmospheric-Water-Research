import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gr_condensate_gazipur_annual_cost_row_check.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.deswater.com/DWT_articles/vol_210_papers/210_2021_164.pdf#page=4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.day_l_h.reduce((a,b,i)=>a+d.units_each*(b*d.day_h+d.night_l_h[i]*d.night_h),0),d.printed_daily_l);near(d.printed_daily_l*d.annual_days,d.conditional_annual_l);near(d.printed_cost_tk+d.heater_unit_tk*d.heater_qty-d.heater_printed_total_tk,d.conditional_corrected_cost_tk);assert.notEqual(d.heater_unit_tk*d.heater_qty,d.heater_printed_total_tk);assert.equal(d.actual_qualified_annual_l,null);assert.equal(d.actual_paid_water_cost,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
