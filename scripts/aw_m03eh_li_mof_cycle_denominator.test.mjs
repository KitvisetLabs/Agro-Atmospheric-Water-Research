import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eh_li_mof_cycle_denominator.json',import.meta.url),'utf8'));
test('AW-M03EH source identity',()=>{assert.equal(d.id,'AW-M03EH');assert.equal(d.source,'https://doi.org/10.3390/buildings16173477');});
test('AW-M03EH arithmetic and adverse',()=>{assert.deepEqual(d.body_cycles_per_module_48h.map(x=>x/2),d.conditional_per_module_per_day);assert.deepEqual(d.conditional_per_module_per_day.map(x=>x*2),d.conditional_both_modules_per_day);assert.equal(d.actual_field_cycles,null);});
test('AW-M03EH evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
