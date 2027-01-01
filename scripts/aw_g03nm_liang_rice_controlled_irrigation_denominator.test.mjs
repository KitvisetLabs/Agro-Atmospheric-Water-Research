import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nm_liang_rice_controlled_irrigation_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://agris.fao.org/search/en/providers/122535/records/65de4a5a7c7033e84bea7ace");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.irrigation_regimes*d.n_regimes,d.conditional_factorial_cells);near(d.synthetic_baseline_irrigation_l*(1-d.reported_irrigation_saving_pct/100),d.synthetic_controlled_irrigation_l);assert.ok(d.reported_nonproductive_reduction_pct[1]<d.reported_irrigation_saving_pct);assert.ok(d.reported_rrmse_ponding_pct!==d.reported_rrmse_yield_pct);assert.equal(d.actual_crop_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
