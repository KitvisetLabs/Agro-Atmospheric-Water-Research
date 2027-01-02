import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04lk_iranshahr_water_index_normalization_hold.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M04LK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://jaehr.muk.ac.ir/article_242848_20896751e7c62fc6f6cfc1d87f8674dc.pdf");assert.equal(d.partition,"original_machine");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{assert.equal(d.raw_weights.reduce((a,b)=>a+b),d.raw_weight_sum);near(d.printed_relative_weights.reduce((a,b)=>a+b),d.printed_weight_sum);near(d.raw_weights.map(v=>v/d.raw_weight_sum).reduce((a,b)=>a+b),d.expected_normalized_sum);near(d.conditional_sar_mean_inputs,d.mean_na_mg_l/22.99/Math.sqrt((d.mean_ca_mg_l/20.039+d.mean_mg_mg_l/12.1525)/2));assert.ok(d.table4_numbered_rows<d.abstract_units);assert.equal(d.confirmed_wqi,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
