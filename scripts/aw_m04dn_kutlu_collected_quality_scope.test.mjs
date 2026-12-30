import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dn_kutlu_collected_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04DN source identity',()=>{assert.equal(d.id,'AW-M04DN');assert.equal(d.source,'https://doi.org/10.65582/aifsc.2026.015');});
test('AW-M04DN arithmetic and adverse',()=>{assert.equal(d.collected_l[1]*d.synthetic_fraction,d.synthetic_outdoor_qualified);assert.equal(d.actual_quality_assay,null);assert.equal(d.actual_potability,null);});
test('AW-M04DN evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
