import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ee_zhou_measured_model_match_scope.json',import.meta.url),'utf8'));
test('AW-M01EE source identity',()=>{assert.equal(d.id,'AW-M01EE');assert.equal(d.source,'https://doi.org/10.3390/su16146193');});
test('AW-M01EE arithmetic and adverse',()=>{assert.ok(Math.abs(d.conditional_relative_difference-.0097560975609756)<1e-12);assert.equal(d.actual_heater_power,null);assert.equal(d.actual_circulating_airflow,null);});
test('AW-M01EE evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
