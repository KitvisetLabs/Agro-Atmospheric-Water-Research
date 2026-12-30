import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eb_abdelwadood_winter_paired_scope.json',import.meta.url),'utf8'));
test('AW-M02EB source identity',()=>{assert.equal(d.id,'AW-M02EB');assert.equal(d.source,'https://doi.org/10.1016/j.desal.2026.120949');});
test('AW-M02EB arithmetic and adverse',()=>{assert.ok(d.conditional_coastal_sec>d.conditional_desert_sec);assert.ok(Math.abs(d.conditional_desert_sec-d.reported_avg_kw_both/d.desert_avg_lh)<1e-12);assert.equal(d.actual_aggregate_sec,null);});
test('AW-M02EB evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
