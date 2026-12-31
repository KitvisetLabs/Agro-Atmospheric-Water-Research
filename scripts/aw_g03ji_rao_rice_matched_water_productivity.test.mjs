import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ji_rao_rice_matched_water_productivity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/resources15090122");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near((d.cf_water_m3_acre-d.nf_water_m3_acre)/d.cf_water_m3_acre,d.water_saving_fraction);near(d.nf_yield_kg_acre/d.nf_water_m3_acre,d.nf_ratio);near(d.cf_yield_kg_acre/d.cf_water_m3_acre,d.cf_ratio);near(d.nf_ratio/d.cf_ratio-1,d.ratio_gain);assert.ok(Math.abs(d.ratio_gain*100-d.printed_gain_pct)>.1);assert.equal(d.actual_awg_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
