import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03db_hamidi_cost_rate_unit_conflict.json',import.meta.url),'utf8'));
test('AW-G03DB source identity',()=>{assert.equal(d.id,'AW-G03DB');assert.equal(d.source,'https://doi.org/10.30574/wjarr.2025.25.1.0154');});
test('AW-G03DB arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_unit_costs[0]-.12/d.conditional_yield_ml_wh[0])<1e-12);assert.ok(Math.abs(d.conditional_exp7_cost-d.exp7_reported_cost)>.05);assert.ok(d.conditional_unit_costs[1]>d.conditional_unit_costs[0]);});
test('AW-G03DB evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
