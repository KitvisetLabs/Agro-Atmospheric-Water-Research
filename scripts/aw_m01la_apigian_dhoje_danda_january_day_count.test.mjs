import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01la_apigian_dhoje_danda_january_day_count.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LA");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Nepal_Fog_Report_Finalv2.pdf#page=105");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.area_m2*d.jan_l_m2_day,d.jan_printed_day_l);near(d.jan_printed_month_l/d.jan_printed_day_l,d.conditional_printed_implied_days);near(d.conditional_calendar_days*d.jan_printed_day_l,d.conditional_calendar_month_l);near(d.conditional_calendar_month_l-d.jan_printed_month_l,d.conditional_gap_l);near(d.annual_author_l/d.area_m2/366,d.conditional_leap_year_rate);assert.equal(d.actual_jan_valid_days,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
