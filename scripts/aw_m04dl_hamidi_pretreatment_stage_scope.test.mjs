import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dl_hamidi_pretreatment_stage_scope.json',import.meta.url),'utf8'));
test('AW-M04DL source identity',()=>{assert.equal(d.id,'AW-M04DL');assert.equal(d.source,'https://doi.org/10.30574/wjarr.2025.25.1.0154');});
test('AW-M04DL arithmetic and adverse',()=>{assert.ok(d.awg2_raw_ml>0);assert.equal(d.qualified_ml,null);assert.equal(d.stage_matched_awg1_vs_awg2,null);});
test('AW-M04DL evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
