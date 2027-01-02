import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qc_suphanburi_rd41_season_matched_water.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://explore.nrct.go.th/file_upload/submitter/file_upload/413d0f753de65da487fca466910c4b7f872f89849b6c8d2c.pdf#page=8");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<2;i++){near(d.flooding_m3_rai[i]-d.awd_m3_rai[i],d.conditional_delta_m3_rai[i]);near(d.conditional_delta_m3_rai[i]/d.flooding_m3_rai[i],d.conditional_reduction[i]);near(1000*d.conditional_delta_m3_rai[i],d.conditional_delta_l_rai[i]);}assert.equal(d.water_source_specific,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
