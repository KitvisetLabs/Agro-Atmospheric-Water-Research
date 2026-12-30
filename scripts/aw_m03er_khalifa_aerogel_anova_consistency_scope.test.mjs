import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03er_khalifa_aerogel_anova_consistency_scope.json',import.meta.url),'utf8'));
test('AW-M03ER source identity',()=>{assert.equal(d.id,'AW-M03ER');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M03ER arithmetic and adverse',()=>{const ss=(a)=>d.n_per_group*a.reduce((s,x)=>s+(x-a.reduce((u,v)=>u+v,0)/a.length)**2,0);assert.ok(Math.abs(ss(d.rh_means)-d.reported_rh_between_ss)<1e-6);assert.ok(Math.abs(ss(d.temp_means)-d.conditional_temp_between_ss)<1e-10);assert.ok(Math.abs(d.conditional_temp_between_ss-d.reported_temp_between_ss)>.39);assert.equal(d.actual_replication,null);});
test('AW-M03ER evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
