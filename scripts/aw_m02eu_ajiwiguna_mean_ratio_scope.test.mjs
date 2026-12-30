import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eu_ajiwiguna_mean_ratio_scope.json',import.meta.url),'utf8'));
test('AW-M02EU source identity',()=>{assert.equal(d.id,'AW-M02EU');assert.equal(d.source,'https://doi.org/10.1088/1742-6596/3188/1/012024');});
test('AW-M02EU arithmetic and adverse',()=>{assert.equal(d.reported_average_sec_kwh_m3/1000,d.reported_sec_kwh_l);assert.equal(d.synthetic_mean_of_ratios,7.5);assert.ok(d.synthetic_mean_of_ratios>d.synthetic_ratio_of_sums);assert.equal(d.actual_pooled_sec,null);});
test('AW-M02EU evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
