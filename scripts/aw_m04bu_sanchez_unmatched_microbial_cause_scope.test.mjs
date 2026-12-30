import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bu_sanchez_unmatched_microbial_cause_scope.json',import.meta.url),'utf8'));
test('AW-M04BU derived scope',()=>{assert.equal(d.lab_uses_supplied_distilled_humidity,true);});
test('AW-M04BU distinct endpoint',()=>{assert.equal(d.paired_heat_treated_microbiology_test,false);});
test('AW-M04BU unresolved endpoint',()=>{assert.equal(d.actual_cause,null);assert.equal(d.accepted,null);});
