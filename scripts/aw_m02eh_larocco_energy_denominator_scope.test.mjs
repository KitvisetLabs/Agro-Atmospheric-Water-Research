import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eh_larocco_energy_denominator_scope.json',import.meta.url),'utf8'));
test('AW-M02EH source identity',()=>{assert.equal(d.id,'AW-M02EH');assert.equal(d.source,'https://doi.org/10.3390/technologies12100178');});
test('AW-M02EH arithmetic and adverse',()=>{assert.equal(d.conditional_desiccant_wh,100);assert.equal(d.conditional_niti_wh,50);assert.ok(d.conditional_halfhour_niti_wh>d.conditional_niti_wh);assert.equal(d.actual_matched_integrated_wh,null);});
test('AW-M02EH evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
