import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02dz_cattani_treatment_wet_boundary.json',import.meta.url),'utf8'));
test('AW-M02DZ source identity',()=>{assert.equal(d.id,'AW-M02DZ');assert.equal(d.source,'https://doi.org/10.3390/app13053094');});
test('AW-M02DZ arithmetic and adverse',()=>{assert.equal(d.total_kwh-d.days*d.treatment_avg_kwh_day,d.conditional_excluded_treatment_kwh);assert.ok(d.conditional_no_treatment_sec<d.whole_sec);assert.ok(d.conditional_wet_no_treatment>d.conditional_wet_full);});
test('AW-M02DZ evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
