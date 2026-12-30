import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02eq_savchenko_fog_flow_exposure_scope.json',import.meta.url),'utf8'));
test('AW-M02EQ source identity',()=>{assert.equal(d.id,'AW-M02EQ');assert.equal(d.source,'https://doi.org/10.3390/biomimetics11110771');});
test('AW-M02EQ arithmetic and adverse',()=>{assert.equal(d.reported_volumetric_flow_m3_h*1000,d.conditional_air_volume_l_h);assert.equal(d.actual_liquid_water_content,null);assert.equal(d.actual_sec,null);});
test('AW-M02EQ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
