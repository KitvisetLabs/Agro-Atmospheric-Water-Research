import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03fa_hassan_mini_tec_regression_scope.json',import.meta.url),'utf8'));
test('AW-M03FA source identity',()=>{assert.equal(d.id,'AW-M03FA');assert.equal(d.source,'https://doi.org/10.1088/1755-1315/1238/1/012013');});
test('AW-M03FA arithmetic and adverse',()=>{assert.ok(Math.abs((d.reported_low_rh-d.printed_intercept)/d.printed_slope-d.conditional_inverse_at_low)<1e-9);assert.notEqual(d.conditional_inverse_at_high,d.reported_high_ml_h);assert.equal(d.actual_yield_regression,null);});
test('AW-M03FA evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
