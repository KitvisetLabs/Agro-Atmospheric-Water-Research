import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04eg_huo_hybrid_validation_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04EG source identity',()=>{assert.equal(d.id,'AW-M04EG');assert.equal(d.source,'https://doi.org/10.3390/en19020468');});
test('AW-M04EG arithmetic and adverse',()=>{assert.equal(d.section_3_experimental_validation,false);assert.equal(d.actual_product_quality,null);assert.equal(d.qualified_atmospheric_water,null);});
test('AW-M04EG evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
