import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rd_thai_dld_pangola_guidance_water_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://nutrition.dld.go.th/images/work_manual/manualplant/1.pangola_adjust.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.conditional_l_rai,d.guidance_m3_rai_45d*1000);near(d.conditional_depth_mm,d.conditional_l_rai/d.rai_m2);near(d.conditional_l_rai_day,d.conditional_l_rai/d.period_days);near(d.conditional_unmatched_water_productivity_kg_m3[0],d.guidance_dm_kg_rai_cut[0]/d.guidance_m3_rai_45d);near(d.conditional_unmatched_water_productivity_kg_m3[1],d.guidance_dm_kg_rai_cut[1]/d.guidance_m3_rai_45d);assert.equal(d.metered_irrigation_l,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
