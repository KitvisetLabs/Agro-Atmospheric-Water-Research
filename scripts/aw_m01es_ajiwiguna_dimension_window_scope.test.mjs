import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01es_ajiwiguna_dimension_window_scope.json',import.meta.url),'utf8'));
test('AW-M01ES source identity',()=>{assert.equal(d.id,'AW-M01ES');assert.equal(d.source,'https://doi.org/10.1088/1742-6596/3188/1/012024');});
test('AW-M01ES arithmetic and adverse',()=>{assert.equal(d.abstract_cm.reduce((a,b)=>a*b),10080);assert.equal(d.figure_labels_cm.reduce((a,b)=>a*b),9044);assert.ok(d.conditional_volume_ratio>1);assert.equal(d.actual_device_volume,null);});
test('AW-M01ES evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
