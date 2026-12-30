import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m04cc_vargas_preprint_event_cluster_scope.json',import.meta.url),'utf8'));
test('AW-M04CC control 1',()=>{assert.equal(d.reported_clusters.reduce((a,b)=>a+b),d.reported_events);});
test('AW-M04CC control 2',()=>{assert.ok(Math.abs(d.conditional_event_shares.reduce((a,b)=>a+b)-1)<1e-9);});
test('AW-M04CC control 3',()=>{assert.equal(d.actual_cluster_water_volume,null);assert.equal(d.actual_potability,null);assert.equal(d.accepted,null);});
