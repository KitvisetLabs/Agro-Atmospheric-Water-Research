import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04kk_kang_nanjing_log_ph_spread.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04KK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.cstam.org.cn/article/doi/10.11676/qxxb2017.022");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ph_range[1]-d.ph_range[0],d.delta_ph);near(10**(d.ph_range[1]-d.ph_range[0]),d.activity_ratio);assert.ok(d.activity_ratio>10000);assert.equal(d.cohort_independent_of_other_nanjing_reports,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
