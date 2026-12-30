import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dq_savchenko_qualified_yield_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DQ source identity',()=>{assert.equal(d.id,'AW-G03DQ');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-G03DQ arithmetic and adverse',()=>{assert.ok(Math.abs(d.c18_fifth_rate*d.synthetic_qualified_fraction[0]-d.synthetic_qualified_rate[0])<1e-10);assert.ok(d.synthetic_qualified_rate[0]<d.synthetic_qualified_rate[1]);assert.equal(d.actual_paid_lcow,null);});
test('AW-G03DQ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
