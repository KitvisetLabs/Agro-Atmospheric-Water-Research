import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ey_ajiwiguna_regression_scope.json',import.meta.url),'utf8'));
test('AW-M03EY source identity',()=>{assert.equal(d.id,'AW-M03EY');assert.equal(d.source,'https://doi.org/10.1088/1742-6596/3188/1/012024');});
test('AW-M03EY arithmetic and adverse',()=>{const f=([t,rh,s])=>d.intercept+d.temperature_coef*t+d.rh_pp_coef*rh+d.surface_coef*s;assert.ok(Math.abs(f(d.synthetic_a)-d.conditional_a)<1e-10);assert.ok(Math.abs(f(d.synthetic_b)-d.conditional_b)<1e-10);assert.ok(d.conditional_b<0);assert.equal(d.actual_generalized_prediction,null);});
test('AW-M03EY evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
