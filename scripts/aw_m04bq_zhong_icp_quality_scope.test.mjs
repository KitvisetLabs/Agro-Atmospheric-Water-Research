import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04bq_zhong_icp_quality_scope.json',import.meta.url),'utf8'));
test('AW-M04BQ source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04BQ calculated boundaries',()=>{assert.equal(d.not_assessed.length,3);assert.ok(Math.abs(d.derived_L_m2_h-.43375)<1e-12);assert.equal(d.accepted,null);});
test('AW-M04BQ no acceptance promotion',()=>{assert.equal(d.accepted,null);});
