import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01dv_kim_indoor_observed_window.json',import.meta.url),'utf8'));
test('AW-M01DV source identity',()=>{assert.equal(d.id,'AW-M01DV');assert.equal(d.source,'https://doi.org/10.3390/su182111185');});
test('AW-M01DV arithmetic and adverse',()=>{assert.ok(Math.abs(d.rounded_product_l-d.total_l)<.001);assert.ok(d.observed_fraction<.5);assert.ok(d.all_day_extrapolation_l>d.total_l);});
test('AW-M01DV evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
