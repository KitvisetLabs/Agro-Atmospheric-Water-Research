import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03dt_xu_field_cycle_denominator_scope.json',import.meta.url),'utf8'));
test('AW-G03DT source identity',()=>{assert.equal(d.id,'AW-G03DT');assert.equal(d.source,'https://doi.org/10.1038/s41467-026-79345-4');});
test('AW-G03DT arithmetic and adverse',()=>{assert.equal(1440/d.nominal_setting_min,d.conditional_max_daily_cycles);assert.ok(Math.abs(d.reported_field_ml_day/d.conditional_max_daily_cycles-d.conditional_ml_cycle_if_48)<1e-9);assert.equal(d.actual_field_cycles,null);assert.equal(d.actual_lcow,null);});
test('AW-G03DT evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
