import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03lq_sandhu_nepal_irrigation_total_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03LQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3389/fpls.2017.01879");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.nepal_wet_cf_irrigation_m3+d.rain_m3,d.cf_total_m3);near(d.nepal_wet_awd_irrigation_m3+d.rain_m3,d.awd_total_m3);near((d.nepal_wet_cf_irrigation_m3-d.nepal_wet_awd_irrigation_m3)/d.nepal_wet_cf_irrigation_m3*100,d.conditional_irrigation_saving_pct);near((d.cf_total_m3-d.awd_total_m3)/d.cf_total_m3*100,d.conditional_total_saving_pct);assert.ok(Math.abs(d.conditional_total_saving_pct-d.printed_header_saving_pct)<.05);assert.equal(d.actual_local_rice_deficit,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
