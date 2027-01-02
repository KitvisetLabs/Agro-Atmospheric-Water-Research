import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rn_nakhon_phanom_pangola_group_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://explore.nrct.go.th/file_upload/submitter/file_upload/n9HyYQ5AvTuQe1tg79071beac2f.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.group_pangola_yield_t_rai_year.reduce((a,b)=>a+b,0),d.printed_sum);near(d.printed_sum/4,d.unweighted_mean);near(Math.round(d.unweighted_mean*100)/100,d.printed_mean);near(d.group_cut_days.reduce((a,b)=>a+b,0)/4,d.mean_cut_days);for(let i=0;i<2;i++)near(d.stated_establishment_depth_cm[i]*10*1600,d.conditional_rai_standing_l[i]);assert.equal(d.metered_irrigation,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
