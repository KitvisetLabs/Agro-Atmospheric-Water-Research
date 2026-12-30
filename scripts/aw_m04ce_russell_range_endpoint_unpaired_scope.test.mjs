import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04ce_russell_range_endpoint_unpaired_scope.json',import.meta.url),'utf8'));
test('AW-M04CE control 1',()=>{assert.ok(Math.abs(d.PM25_industrial[1]/d.PM25_urban[1]-d.conditional_PMmax_ratio)<1e-8);});
test('AW-M04CE control 2',()=>{assert.equal(d.Al_industrial[1]/d.Al_urban[1],d.conditional_Almax_ratio);assert.ok(d.conditional_Almin_ratio<1);});
test('AW-M04CE control 3',()=>{assert.equal(d.accepted,null);assert.equal(d.actual_matched_extrema,null);assert.equal(d.actual_causal_transfer,null);assert.equal(d.actual_potability,null);});
