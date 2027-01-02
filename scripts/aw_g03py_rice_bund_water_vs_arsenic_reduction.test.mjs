import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03py_rice_bund_water_vs_arsenic_reduction.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/24961792/");assert.equal(d.partition,"special_applied_agriculture");assert.equal(d.access,"2027-01-02 UTC / 2027-01-02 ICT");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_baseline_water_l*(1-d.mean_seasonal_water_reduction_pct/100),d.synthetic_remaining_water_l);near(d.synthetic_baseline_as_units*(1-d.mean_soil_arsenic_loading_reduction_pct/100),d.synthetic_remaining_as_units);near(d.mean_seasonal_water_reduction_pct/d.mean_soil_arsenic_loading_reduction_pct,d.conditional_reduction_ratio);assert.equal(d.soil_as_per_l_not_inferred,true);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
