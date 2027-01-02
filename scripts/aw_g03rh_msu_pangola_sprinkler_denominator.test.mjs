import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rh_msu_pangola_sprinkler_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://clinictech.ops.go.th/online/cmo/FinalReport/2025101175211.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.nominal_sprinkler_l_h/d.nominal_area_m2,d.conditional_depth_mm_h);near(d.target_l_m2*d.nominal_area_m2,d.conditional_target_l);near(d.conditional_target_l/d.nominal_sprinkler_l_h,d.conditional_target_h);near(d.printed_w*d.printed_hours/1000,d.recomputed_kwh);near(d.printed_w*6/1000,d.printed_kwh);assert.ok(d.recomputed_kwh!==d.printed_kwh);assert.equal(d.matched_meter,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
