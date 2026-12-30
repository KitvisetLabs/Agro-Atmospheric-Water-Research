import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01dz_abdelwadood_imputation_denominator.json',import.meta.url),'utf8'));
test('AW-M01DZ source identity',()=>{assert.equal(d.id,'AW-M01DZ');assert.equal(d.source,'https://doi.org/10.1016/j.desal.2026.120949');});
test('AW-M01DZ arithmetic and adverse',()=>{assert.equal(d.approx_confident_estimates+d.approx_fallback_estimates,d.conditional_estimates_sum);assert.ok(d.conditional_confident_share>d.conditional_share_against_entries);assert.equal(d.approx_entries-d.conditional_estimates_sum,d.conditional_numeric_residual);});
test('AW-M01DZ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
