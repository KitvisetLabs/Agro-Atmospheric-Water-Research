import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dp_khalifa_aerogel_paired_recovery_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DP source identity',()=>{assert.equal(d.id,'AW-G03DP');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-G03DP arithmetic and adverse',()=>{assert.ok(Math.abs((d.synthetic_collected[0]/d.synthetic_adsorbed[0]+d.synthetic_collected[1]/d.synthetic_adsorbed[1])/2-d.mean_individual_ratio)<1e-12);assert.ok(d.conditional_pooled_ratio<d.mean_individual_ratio);assert.equal(d.actual_efficiency,null);assert.equal(d.actual_lcow,null);});
test('AW-G03DP evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
