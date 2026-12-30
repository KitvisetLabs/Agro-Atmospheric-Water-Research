import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eq_xu_cycle_count_scope.json',import.meta.url),'utf8'));
test('AW-M01EQ source identity',()=>{assert.equal(d.id,'AW-M01EQ');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-M01EQ arithmetic and adverse',()=>{assert.deepEqual(d.sorption_min.map((s,i)=>Math.floor(1440/(s+d.desorption_min[i]))),d.conditional_floor);assert.equal(d.conditional_floor[2]-d.reported_daily_cycles[2],1);assert.equal(d.actual_cycle_count,null);});
test('AW-M01EQ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
