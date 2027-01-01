import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ik_wang_canopy_acid_flux_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.atmosres.2025.108605");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.abstract_mm_day-d.result_mm_day,d.abstract_result_gap_mm);near(d.total_ion_flux_meq_m2_day/d.result_mm_day,d.conditional_ion_meq_l_result);near(d.total_ion_flux_meq_m2_day/d.abstract_mm_day,d.conditional_ion_meq_l_abstract);assert.equal(d.approved_catch,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
