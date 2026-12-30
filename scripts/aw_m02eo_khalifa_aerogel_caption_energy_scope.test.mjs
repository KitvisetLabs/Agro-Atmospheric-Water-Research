import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eo_khalifa_aerogel_caption_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02EO source identity',()=>{assert.equal(d.id,'AW-M02EO');assert.equal(d.source,'https://doi.org/10.3390/polym18232948');});
test('AW-M02EO arithmetic and adverse',()=>{assert.notEqual(d.caption_predicted_peak_c,d.reported_observed_peak_c);assert.ok(d.conditional_yield_ratio>2);assert.equal(d.actual_energy_optimum,null);});
test('AW-M02EO evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
