import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03rl_nong_khai_existing_pond_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03RL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://fish.ku.ac.th/pdf/Bulletin29-38/Bulletin35-2-3.pdf");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.pond_sample/d.farm_sample,d.sampled_ponds_per_farm);near(d.water_sampled_ponds/d.pond_sample,d.water_sample_coverage_fraction);near(d.water_source_pct.reduce((a,b)=>a+b,0),d.source_pct_sum);assert.ok(d.source_pct_sum>100);assert.equal(d.pangola_specific_meter,null);assert.equal(d.rice_specific_meter,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
