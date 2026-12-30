import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ee_tao_copper_foam_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04EE source identity',()=>{assert.equal(d.id,'AW-M04EE');assert.equal(d.source,'https://doi.org/10.1021/acsami.6c14519');});
test('AW-M04EE arithmetic and adverse',()=>{assert.equal(d.measured_copper_mg_l,null);assert.equal(d.microbial_quality,null);assert.equal(d.qualified_yield,null);});
test('AW-M04EE evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
