import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03pc_rahman_rice_grain_fraction_water_quality_control.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/17599387/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_as_mg_l*d.synthetic_l,d.conditional_input_as_mg);near(d.dhan28_brown_parboiled_mg_kg_dw/d.dhan28_brown_nonparboiled_mg_kg_dw,d.same_fraction_ratio);assert.ok(d.source_wording_conflict);assert.equal(d.water_sample_n,6);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
