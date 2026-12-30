import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m02ch_kutlu_pooled_sec_weighting.json',import.meta.url),'utf8'));
test('AW-M02CH derived scope',()=>{assert.ok(Math.abs(d.pooled_SEC-d.kWh.reduce((a,b)=>a+b)/d.water_L.reduce((a,b)=>a+b))<1e-9);});
test('AW-M02CH distinct endpoint',()=>{assert.ok(d.pooled_SEC<d.arithmetic_SEC);});
test('AW-M02CH unresolved endpoint',()=>{assert.equal(d.annual_SEC,null);assert.equal(d.accepted,null);});
