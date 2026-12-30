import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ei_lin_fog_ranking_area_scope.json',import.meta.url),'utf8'));
test('AW-M03EI source identity',()=>{assert.equal(d.id,'AW-M03EI');assert.equal(d.source,'https://doi.org/10.3390/biomimetics10030143');});
test('AW-M03EI arithmetic and adverse',()=>{assert.ok(d.best_reported_rates[2]>d.best_reported_rates[0]);assert.ok(d.conditional_five_vs_bump_ratio<1.005);assert.equal(d.actual_rate_denominator,null);});
test('AW-M03EI evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
