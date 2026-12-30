import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dp_lin_fog_quality_aging_scope.json',import.meta.url),'utf8'));
test('AW-M04DP source identity',()=>{assert.equal(d.id,'AW-M04DP');assert.equal(d.source,'https://doi.org/10.3390/biomimetics10030143');});
test('AW-M04DP arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_angle_change-15.2)<1e-12);assert.ok(d.pc_angle_later_approx>d.pc_angle_day1);assert.equal(d.actual_potability,null);});
test('AW-M04DP evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
