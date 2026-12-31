import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gl_pangola_nitrogen_cut_cross_factor_baseline.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/view/240426");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.n_levels_kg_rai.forEach((v,i)=>near(v*6.25,d.n_levels_kg_ha[i]));near(d.n_levels_kg_rai.length*d.cut_intervals_days.length,d.conditional_treatment_cells);near(d.conditional_treatment_cells*d.replications,d.conditional_subplots);assert.equal(d.actual_plot_n,null);assert.equal(d.actual_irrigation_l,null);assert.equal(d.actual_marginal_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
