import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01eb_li_mof_component_system_scope.json',import.meta.url),'utf8'));
test('AW-M01EB source identity',()=>{assert.equal(d.id,'AW-M01EB');assert.equal(d.source,'https://doi.org/10.3390/buildings16173477');});
test('AW-M01EB arithmetic and adverse',()=>{assert.equal(d.experimental_component,true);assert.ok(d.model_max_temperature_c>d.experimental_max_temperature_c);assert.ok(d.conditional_ratio>1.5&&d.conditional_ratio<1.6);});
test('AW-M01EB evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
