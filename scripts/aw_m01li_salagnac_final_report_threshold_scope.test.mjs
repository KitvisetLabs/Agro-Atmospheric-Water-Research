import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01li_salagnac_final_report_threshold_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/wp-content/uploads/2015/08/Haiti_Final_Total_Report.pdf#page=3");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.rounded_rates_l_m2_day.length,d.site_count);assert.equal(d.rounded_rates_l_m2_day.filter(x=>x>d.threshold_l_m2_day).length,d.printed_strict_above_count);assert.equal(d.rounded_rates_l_m2_day.filter(x=>x>=d.threshold_l_m2_day).length,d.printed_at_least_count);near(Math.max(...d.rounded_rates_l_m2_day)/Math.min(...d.rounded_rates_l_m2_day),d.extreme_ratio);near(100*d.correlation_r**2,d.conditional_r_squared_pct);assert.ok(d.printed_strict_above_count!==d.source_claim_above_3_count);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
