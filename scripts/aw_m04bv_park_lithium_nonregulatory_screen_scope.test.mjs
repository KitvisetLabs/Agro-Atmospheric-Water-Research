import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bv_park_lithium_nonregulatory_screen_scope.json',import.meta.url),'utf8'));
test('AW-M04BV derived scope',()=>{assert.ok(d.derived_ug_L.every((x,i)=>x===1000*d.sample_Li_mg_L[i]));});
test('AW-M04BV distinct endpoint',()=>{assert.ok(d.screen_ratios_USGS.every(x=>x>1));});
test('AW-M04BV unresolved endpoint',()=>{assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
