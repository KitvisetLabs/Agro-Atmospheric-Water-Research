import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eb_savchenko_fog_nd_and_surface_scope.json',import.meta.url),'utf8'));
test('AW-M04EB source identity',()=>{assert.equal(d.id,'AW-M04EB');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M04EB arithmetic and adverse',()=>{assert.equal(d.reported_c6_fifth_angle,'n/d');assert.ok(d.conditional_c6_retention<.8);assert.equal(d.actual_leachate,null);assert.equal(d.actual_water_quality,null);});
test('AW-M04EB evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
