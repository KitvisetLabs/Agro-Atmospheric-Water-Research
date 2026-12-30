import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ef_abdelwadood_nameplate_availability.json',import.meta.url),'utf8'));
test('AW-M03EF source identity',()=>{assert.equal(d.id,'AW-M03EF');assert.equal(d.source,'https://doi.org/10.1016/j.desal.2026.120949');});
test('AW-M03EF arithmetic and adverse',()=>{assert.ok(d.conditional_desert_day[1]<d.nominal_l_day);assert.equal(d.conditional_desert_peak_days[1]*2,d.conditional_desert_peak_days[0]);assert.equal(d.actual_duty_fraction,null);});
test('AW-M03EF evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
