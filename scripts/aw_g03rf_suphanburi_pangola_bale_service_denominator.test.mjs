import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rf_suphanburi_pangola_bale_service_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://suphanburi.doae.go.th/doembangnangbuat/?p=2073");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.conditional_bales_all_area[0],d.area_rai*d.reported_bales_rai[0]);assert.equal(d.conditional_bales_all_area[1],d.area_rai*d.reported_bales_rai[1]);assert.equal(d.conditional_gross_thb_rai[0],d.reported_bales_rai[0]*d.reported_bale_price_thb[0]);assert.equal(d.conditional_gross_thb_rai[1],d.reported_bales_rai[1]*d.reported_bale_price_thb[1]);assert.equal(d.conditional_gross_all_area_thb[0],d.conditional_gross_thb_rai[0]*d.area_rai);assert.equal(d.conditional_gross_all_area_thb[1],d.conditional_gross_thb_rai[1]*d.area_rai);assert.equal(d.actual_bale_mass_kg,null);assert.equal(d.actual_water_meter_l,null);assert.equal(d.actual_paid_revenue_thb,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
