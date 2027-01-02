import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lv_falda_verde_calendar_capture_and_date_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.revistaterraaustralis.cl/index.php/rgch/article/download/160/83/1628");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.reported_nonzero_sum_l/d.calendar_months,d.conditional_mean_all_months_l);near(d.reported_nonzero_sum_l/d.positive_months,d.positive_month_mean_l);near(d.conditional_mean_all_months_l/d.reported_mean_l_m2_month,d.conditional_implied_area_m2);assert.equal(d.calendar_months-d.positive_months,d.table_dash_months.length);assert.equal(d.date_hold,true);assert.equal(d.actual_active_mesh_area_m2,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
