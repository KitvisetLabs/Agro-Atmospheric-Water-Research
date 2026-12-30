import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02cf_kharseh_control_projection_scope.json',import.meta.url),'utf8'));
test('AW-M02CF source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M02CF calculated boundaries',()=>{assert.ok(Math.abs(d.derived_conditional_SEC_ratio-.4385964912)<1e-9);assert.equal(d.actual_controlled_yield,null);assert.equal(d.actual_controlled_energy,null);});
test('AW-M02CF no acceptance promotion',()=>{assert.equal(d.accepted,null);});
