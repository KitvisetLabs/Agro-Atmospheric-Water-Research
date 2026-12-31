import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03iq_islam_rice_validation_fixed_input.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03IQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.2166/wcc.2026.391");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.observed_GY_t_ha[1]/d.observed_GY_t_ha[0],.943307086614);near((d.observed_WP_kg_m3[1]/d.observed_WP_kg_m3[0]-1)*100,45.90163934426);near(10*d.baseline_GY/d.baseline_WI_cm,.869909054962);assert.equal(d.plots,d.treatments*d.replicates);assert.equal(d.projected_total-d.projected_positive,8);assert.equal(d.actual_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
