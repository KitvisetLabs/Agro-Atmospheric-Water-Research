import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ek_zhou_rendered_unit_scope.json',import.meta.url),'utf8'));
test('AW-M03EK source identity',()=>{assert.equal(d.id,'AW-M03EK');assert.equal(d.source,'https://doi.org/10.3390/su16146193');});
test('AW-M03EK arithmetic and adverse',()=>{assert.equal(d.rendered_eq2_denominator/d.dimensional_conversion_g_to_kg,d.conditional_numeric_ratio);assert.equal(d.actual_implementation_units,null);assert.equal(d.conditional_numeric_ratio,3.6);});
test('AW-M03EK evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
