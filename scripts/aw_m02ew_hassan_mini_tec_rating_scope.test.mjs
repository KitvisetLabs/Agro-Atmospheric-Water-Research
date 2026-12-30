import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ew_hassan_mini_tec_rating_scope.json',import.meta.url),'utf8'));
test('AW-M02EW source identity',()=>{assert.equal(d.id,'AW-M02EW');assert.equal(d.source,'https://doi.org/10.1088/1755-1315/1238/1/012013');});
test('AW-M02EW arithmetic and adverse',()=>{assert.ok(Math.abs(d.tec_count*d.tec_max_w+d.cooling_fan_count*d.cooling_fan_max_w+d.ventilation_fan_max_w-d.conditional_component_sum_w)<1e-9);assert.ok(Math.abs(d.nominal_tec_voltage*d.nominal_tec_current_a-d.conditional_voltage_current_w)<1e-9);assert.equal(d.actual_metered_sec,null);});
test('AW-M02EW evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
