import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ev_huo_hybrid_power_scope.json',import.meta.url),'utf8'));
test('AW-M02EV source identity',()=>{assert.equal(d.id,'AW-M02EV');assert.equal(d.source,'https://doi.org/10.3390/en19020468');});
test('AW-M02EV arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_compressor_kwh_m3-d.reported_compressor_kwh_m3)<.01);assert.ok(Math.abs(d.conditional_with_fan_kwh_m3-d.reported_with_fan_kwh_m3)<.01);assert.equal(d.actual_wall_energy,null);});
test('AW-M02EV evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
