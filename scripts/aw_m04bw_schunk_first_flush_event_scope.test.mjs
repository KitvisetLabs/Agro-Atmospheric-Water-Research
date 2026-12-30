import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04bw_schunk_first_flush_event_scope.json',import.meta.url),'utf8'));
test('AW-M04BW derived scope',()=>{assert.equal(d.first_flush_nitrate_mg_L.filter(x=>x>d.historical_comparison_mg_L).length,d.first_exceed_count);});
test('AW-M04BW distinct endpoint',()=>{assert.equal(d.steady_nitrate_mg_L.filter(x=>x>d.historical_comparison_mg_L).length,0);});
test('AW-M04BW unresolved endpoint',()=>{assert.equal(d.same_event,false);assert.equal(d.accepted,null);});
