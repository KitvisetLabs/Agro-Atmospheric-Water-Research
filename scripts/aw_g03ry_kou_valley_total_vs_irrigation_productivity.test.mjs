import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ry_kou_valley_total_vs_irrigation_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://link.springer.com/article/10.1007/s10705-024-10360-x");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(100*(1/(1-d.irrig_volume_percent_reduction/100)-1),d.conditional_constant_yield_irrig_wp_gain_pct);assert.ok(d.conditional_constant_yield_irrig_wp_gain_pct!==d.source_average_wp_gain_pct);assert.ok(d.total_water_reduction_wet_dry_pct[1]<d.irrig_volume_percent_reduction);assert.equal(d.actual_setpoint,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
