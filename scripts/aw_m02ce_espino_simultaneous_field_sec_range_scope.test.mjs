import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02ce_espino_simultaneous_field_sec_range_scope.json',import.meta.url),'utf8'));
test('AW-M02CE source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02CE calculated boundaries',()=>{assert.ok(d.derived_yield_ratio_bounds[0]>4);assert.ok(d.derived_SEC_ratio_bounds[0]>3);assert.equal(d.actual_paired_power,null);});
test('AW-M02CE no acceptance promotion',()=>{assert.equal(d.accepted,null);});
