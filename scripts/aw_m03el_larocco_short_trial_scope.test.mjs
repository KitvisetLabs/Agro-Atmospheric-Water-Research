import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03el_larocco_short_trial_scope.json',import.meta.url),'utf8'));
test('AW-M03EL source identity',()=>{assert.equal(d.id,'AW-M03EL');assert.equal(d.source,'https://doi.org/10.3390/technologies12100178');});
test('AW-M03EL arithmetic and adverse',()=>{assert.equal(d.trial_h*d.trials_per_device,d.conditional_observed_trial_hours);assert.equal(d.source_data_retrieved,false);assert.equal(d.actual_fatigue_lifetime,null);});
test('AW-M03EL evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
