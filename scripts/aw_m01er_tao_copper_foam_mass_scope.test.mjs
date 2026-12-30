import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01er_tao_copper_foam_mass_scope.json',import.meta.url),'utf8'));
test('AW-M01ER source identity',()=>{assert.equal(d.id,'AW-M01ER');assert.equal(d.source,'https://doi.org/10.1021/acsami.6c14519');});
test('AW-M01ER arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_l_kg_day*d.synthetic_loading_kg-d.conditional_day_l)<1e-12);assert.equal(d.actual_loading_kg,null);assert.equal(d.actual_day_l,null);});
test('AW-M01ER evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
