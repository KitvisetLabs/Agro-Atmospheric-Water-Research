import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dn_campos_hydrocell_scaling_cost_scope.json',import.meta.url),'utf8'));
test('AW-G03DN source identity',()=>{assert.equal(d.id,'AW-G03DN');assert.equal(d.source,'https://doi.org/10.1038/s41545-025-00534-7');});
test('AW-G03DN arithmetic and adverse',()=>{assert.equal(d.reported_projection_units*d.stated_approx_yield_l_unit_day,d.projected_l_day);assert.equal(d.actual_paid_lcow,null);});
test('AW-G03DN evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
