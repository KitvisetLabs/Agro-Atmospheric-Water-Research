import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03en_malik_dew_control_ratio_conflict.json',import.meta.url),'utf8'));
test('AW-M03EN source identity',()=>{assert.equal(d.id,'AW-M03EN');assert.equal(d.source,'https://doi.org/10.3390/atmos14121736');});
test('AW-M03EN arithmetic and adverse',()=>{assert.notEqual(d.conditional_stem_round_two,d.abstract_stem_reported);assert.equal(Number(d.body_ratios_vs_perspex[3].toFixed(2)),1.02);assert.equal(d.actual_paired_raw_rows,null);});
test('AW-M03EN evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
