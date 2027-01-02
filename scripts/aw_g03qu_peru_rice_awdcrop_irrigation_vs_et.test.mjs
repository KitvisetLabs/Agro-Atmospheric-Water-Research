import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03qu_peru_rice_awdcrop_irrigation_vs_et.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03QU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2072-4292/16/20/3882");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.cf_mm-d.awd10_mm,d.irrigation_saved_mm);near(d.irrigation_saved_mm*1600,d.irrigation_saved_l_rai);near(d.irrigation_saved_mm/d.cf_mm,d.irrigation_reduction);near((d.cf_etc_mm-d.awd10_etc_mm)/d.cf_etc_mm,d.etc_reduction);near((d.cf_yield_t_ha-d.awd10_yield_t_ha)/d.cf_yield_t_ha,d.yield_reduction);near(d.cf_yield_t_ha*1000/(d.cf_mm*10),d.ratio_mean_cf);near(d.awd10_yield_t_ha*1000/(d.awd10_mm*10),d.ratio_mean_awd10);assert.ok(d.irrigation_reduction>d.etc_reduction);assert.equal(d.local_awg_baseline,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
