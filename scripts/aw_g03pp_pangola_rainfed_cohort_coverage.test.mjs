import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pp_pangola_rainfed_cohort_coverage.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://redcol.minciencias.gov.co/Record/Agrosavia2_70743d914908319a6941db89ec40ddda/Details");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.pastures*d.fictional_months,d.conditional_pasture_months);assert.equal(d.monthly_sampling,true);assert.equal(d.actual_complete_sample_count,null);assert.equal(d.actual_irrigation_comparison,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
