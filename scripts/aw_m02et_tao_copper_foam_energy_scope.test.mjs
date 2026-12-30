import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02et_tao_copper_foam_energy_scope.json',import.meta.url),'utf8'));
test('AW-M02ET source identity',()=>{assert.equal(d.id,'AW-M02ET');assert.equal(d.source,'https://doi.org/10.1021/acsami.6c14519');});
test('AW-M02ET arithmetic and adverse',()=>{assert.ok(Math.abs(d.reported_sec_kwh_l*d.reported_l_kg_day-d.conditional_product_kwh_kg_day)<1e-10);assert.ok(Math.abs(d.conditional_l_kwh*d.reported_sec_kwh_l-1)<1e-12);assert.equal(d.actual_whole_system_boundary,null);});
test('AW-M02ET evidence hold',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
