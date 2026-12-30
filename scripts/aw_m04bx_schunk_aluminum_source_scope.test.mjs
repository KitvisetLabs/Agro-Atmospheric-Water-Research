import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bx_schunk_aluminum_source_scope.json',import.meta.url),'utf8'));
test('AW-M04BX control 1',()=>{assert.equal(Math.max(...d.first_Al_mg_L),d.first_max);});
test('AW-M04BX control 2',()=>{assert.equal(Math.max(...d.steady_Al_mg_L),d.steady_max);assert.equal(d.paired_events,false);});
test('AW-M04BX control 3',()=>{assert.equal(d.actual_regulatory_status,null);assert.equal(d.table_guideline,null);assert.equal(d.accepted,null);});
