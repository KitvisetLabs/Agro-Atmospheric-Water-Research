import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ec_lin_fog_chamber_source_scope.json',import.meta.url),'utf8'));
test('AW-M01EC source identity',()=>{assert.equal(d.id,'AW-M01EC');assert.equal(d.source,'https://doi.org/10.3390/biomimetics10030143');});
test('AW-M01EC arithmetic and adverse',()=>{assert.equal(d.conditional_feed_ml,d.window_h*d.humidifier_feed_ml_h);assert.ok(Math.abs(d.conditional_mass_g-.7499776)<1e-10);assert.equal(d.actual_airborne_capture_efficiency,null);});
test('AW-M01EC evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
