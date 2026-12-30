import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eg_singh_dhanbad_dew_sample_scope.json',import.meta.url),'utf8'));
test('AW-M01EG source identity',()=>{assert.equal(d.id,'AW-M01EG');assert.equal(d.source,'https://doi.org/10.1080/09593330.2024.2422552');});
test('AW-M01EG arithmetic and adverse',()=>{assert.equal(d.dew_samples*d.reported_mean_l_m2,d.synthetic_equal_area_event_sum_l_m2);assert.equal(d.actual_event_count,null);assert.equal(d.actual_total_l,null);});
test('AW-M01EG evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
