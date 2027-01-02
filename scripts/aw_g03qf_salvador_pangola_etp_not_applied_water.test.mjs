import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qf_salvador_pangola_etp_not_applied_water.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://agris.fao.org/search/en/records/67bdb2597a9727816ad3bc43");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.potential_et_mm_month,d.conditional_l_m2_month);near(d.conditional_l_m2_month*1600,d.conditional_l_rai_month);assert.equal(d.interval_days.length,4);assert.equal(d.replicates,5);assert.equal(d.dry_matter_advantage_reported,false);assert.equal(d.actual_applied_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
