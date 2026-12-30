import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04dm_abdelwadood_quality_imputation_scope.json',import.meta.url),'utf8'));
test('AW-M04DM source identity',()=>{assert.equal(d.id,'AW-M04DM');assert.equal(d.source,'https://doi.org/10.1016/j.desal.2026.120949');});
test('AW-M04DM arithmetic and adverse',()=>{assert.equal(d.gross_separate_instrumentation,false);assert.equal(d.water_quality_channel_imputation,true);assert.equal(d.accepted_qualified_volume,null);});
test('AW-M04DM evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
