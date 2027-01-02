import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ru_mwea_soil_denominator_audit.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://ojs.jkuat.ac.ke/index.php/JAGST/article/download/7/7/15");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near((d.vs_cf_m3-d.vs_awd_m3)/d.vs_cf_m3*100,d.vs_irrigation_only_saving_pct);near((d.ns_cf_m3-d.ns_awd_m3)/d.ns_cf_m3*100,d.ns_irrigation_only_saving_pct);assert.ok(d.vs_irrigation_only_saving_pct>d.printed_vs_saving_pct&&d.ns_irrigation_only_saving_pct>d.printed_ns_saving_pct);assert.equal(d.matched_rainfall_denominator,null);assert.equal(d.raw_meter_series,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
