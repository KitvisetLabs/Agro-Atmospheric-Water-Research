import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03cz_mendoza_tariff_period_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03CZ source identity',()=>{assert.equal(d.id,'AW-G03CZ');assert.equal(d.source,'https://doi.org/10.3390/app9163278');});
test('AW-G03CZ arithmetic and adverse',()=>{assert.ok(d.conditional_aug_cost.every((v,i)=>Math.abs(v-d.conditional_aug_sec*d.historical_tariffs[i])<1e-12));assert.ok(d.conditional_jan_cost[0]>d.reported_cost_bounds[1]);assert.ok(d.conditional_aug_cost[0]>d.reported_cost_bounds[0]);});
test('AW-G03CZ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
