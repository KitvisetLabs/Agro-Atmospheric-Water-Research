import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eo_savchenko_fog_background_scope.json',import.meta.url),'utf8'));
test('AW-M01EO source identity',()=>{assert.equal(d.id,'AW-M01EO');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M01EO arithmetic and adverse',()=>{assert.equal(d.reported_blank_max_g_h*1000/d.reported_plate_face_cm2,3.125);assert.ok(d.conditional_blank_to_rate<.008);assert.equal(d.actual_blank_corrected_rate,null);});
test('AW-M01EO evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
