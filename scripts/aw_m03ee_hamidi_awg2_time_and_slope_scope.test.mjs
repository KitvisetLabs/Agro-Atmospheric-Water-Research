import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ee_hamidi_awg2_time_and_slope_scope.json',import.meta.url),'utf8'));
test('AW-M03EE source identity',()=>{assert.equal(d.id,'AW-M03EE');assert.equal(d.source,'https://doi.org/10.30574/wjarr.2025.25.1.0154');});
test('AW-M03EE arithmetic and adverse',()=>{assert.ok(d.exp5_rates[0]>d.exp5_printed_rate&&d.exp5_rates[1]<d.exp5_printed_rate);assert.ok(d.exp7_endpoint_rates.every(x=>x<d.exp7_slope));assert.equal(d.actual_matching_elapsed,null);});
test('AW-M03EE evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
