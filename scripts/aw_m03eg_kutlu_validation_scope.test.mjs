import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03eg_kutlu_validation_scope.json',import.meta.url),'utf8'));
test('AW-M03EG source identity',()=>{assert.equal(d.id,'AW-M03EG');assert.equal(d.source,'https://doi.org/10.65582/aifsc.2026.015');});
test('AW-M03EG arithmetic and adverse',()=>{assert.equal(d.synthetic_predicted/d.synthetic_collected-1,-.06000000000000005);assert.notDeepEqual(d.synthetic_time_series_observed,d.synthetic_time_series_predicted);assert.equal(d.formal_uncertainty,null);});
test('AW-M03EG evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
