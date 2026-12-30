import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bz_luo_untested_condensate_analyte_scope.json',import.meta.url),'utf8'));
test('AW-M04BZ control 1',()=>{assert.equal(d.reported_unmeasured_classes.length,4);});
test('AW-M04BZ control 2',()=>{assert.ok(d.actual_independent_results.every(x=>x===null));});
test('AW-M04BZ control 3',()=>{assert.equal(d.actual_potability,null);assert.equal(d.actual_intended_use_clearance,null);assert.equal(d.accepted,null);});
