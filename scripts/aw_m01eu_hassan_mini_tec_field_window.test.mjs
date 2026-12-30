import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eu_hassan_mini_tec_field_window.json',import.meta.url),'utf8'));
test('AW-M01EU source identity',()=>{assert.equal(d.id,'AW-M01EU');assert.equal(d.source,'https://doi.org/10.1088/1755-1315/1238/1/012013');});
test('AW-M01EU arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_12h_ml.reduce((a,b)=>a+b)-d.conditional_total_ml)<1e-9);assert.ok(Math.abs(d.conditional_total_ml/36-d.conditional_mean_ml_h)<1e-9);assert.equal(d.actual_24h_yield,null);});
test('AW-M01EU evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
