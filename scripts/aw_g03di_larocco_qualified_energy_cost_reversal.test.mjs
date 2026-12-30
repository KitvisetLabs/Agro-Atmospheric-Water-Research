import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03di_larocco_qualified_energy_cost_reversal.json',import.meta.url),'utf8'));
test('AW-G03DI source identity',()=>{assert.equal(d.id,'AW-G03DI');assert.equal(d.source,'https://doi.org/10.3390/technologies12100178');});
test('AW-G03DI arithmetic and adverse',()=>{assert.ok(d.conditional_niti_kwh_l<d.conditional_desiccant_kwh_l);assert.ok(d.synthetic_niti_kwh_qualified_l>d.conditional_desiccant_kwh_l);assert.equal(d.actual_lcow,null);});
test('AW-G03DI evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
