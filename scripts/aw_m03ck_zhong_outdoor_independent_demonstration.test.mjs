import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ck_zhong_outdoor_independent_demonstration.json',import.meta.url),'utf8'));
test('AW-M03CK source scope',()=>{assert.ok(d.source.startsWith('https://'));assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M03CK calculated boundaries',()=>{assert.ok(Math.abs(d.derived_unmatched_outdoor_ratio-1.212345679)<1e-9);assert.ok(Math.abs(d.derived_oct_event_window_L_m2_h-.18)<1e-12);assert.equal(d.actual_pooled_replicate_mean,null);});
test('AW-M03CK no acceptance promotion',()=>{assert.equal(d.accepted,null);});
