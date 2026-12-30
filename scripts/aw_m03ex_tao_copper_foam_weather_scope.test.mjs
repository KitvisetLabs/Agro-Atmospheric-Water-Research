import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ex_tao_copper_foam_weather_scope.json',import.meta.url),'utf8'));
test('AW-M03EX source identity',()=>{assert.equal(d.id,'AW-M03EX');assert.equal(d.source,'https://doi.org/10.1021/acsami.6c14519');});
test('AW-M03EX arithmetic and adverse',()=>{assert.ok(Math.abs(d.temperature_c[1]-d.temperature_c[0]-d.temperature_span_c)<1e-10);assert.ok(Math.abs(d.rh_pct[1]-d.rh_pct[0]-d.rh_span_pp)<1e-10);assert.equal(d.actual_joint_extremes,null);});
test('AW-M03EX evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
