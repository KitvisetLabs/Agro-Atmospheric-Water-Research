import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03og_islam_rice_genotype_as_yield_range.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.scitotenv.2017.07.111");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_grain_as_unit*(1-d.source_as_reduction_pct[1]/100),d.conditional_grain_as_index[0]);near(d.synthetic_baseline_grain_as_unit*(1-d.source_as_reduction_pct[0]/100),d.conditional_grain_as_index[1]);d.source_yield_increase_pct.forEach((v,i)=>near(d.synthetic_baseline_yield_unit*(1+v/100),d.conditional_yield_index[i]));assert.equal(d.actual_matched_site_pairs,null);assert.equal(d.actual_water_volume,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
