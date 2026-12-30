import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dh_zhou_economic_mode_qualified_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DH source identity',()=>{assert.equal(d.id,'AW-G03DH');assert.equal(d.source,'https://doi.org/10.3390/su16146193');});
test('AW-G03DH arithmetic and adverse',()=>{assert.ok(d.modeled_40c20pct_appendixB_10rph.production>d.modeled_40c20pct_appendixB_8rph.production);assert.ok(d.conditional_yield_q[0]<d.conditional_yield_q[1]);assert.equal(d.actual_lcow,null);});
test('AW-G03DH evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
