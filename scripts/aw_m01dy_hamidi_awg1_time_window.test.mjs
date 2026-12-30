import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01dy_hamidi_awg1_time_window.json',import.meta.url),'utf8'));
test('AW-M01DY source identity',()=>{assert.equal(d.id,'AW-M01DY');assert.equal(d.source,'https://doi.org/10.30574/wjarr.2025.25.1.0154');});
test('AW-M01DY arithmetic and adverse',()=>{assert.ok(d.conditional_table_decimal_rate>d.conditional_prose_rate);assert.ok(Math.abs(d.conditional_prose_rate-d.source_slope_ml_h)<2);assert.ok(d.conditional_daily_prose<d.source_extrapolated_daily_ml);});
test('AW-M01DY evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
