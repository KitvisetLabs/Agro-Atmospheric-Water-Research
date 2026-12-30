import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const d=JSON.parse(readFileSync(new URL('../docs/aw_m01ch_montecinos_prewet_event_boundary.json',import.meta.url),'utf8'));
test('AW-M01CH derived scope',()=>{assert.equal(d.short_events,d.isolated_short_zero+d.preceded_short_positive);});
test('AW-M01CH distinct endpoint',()=>{assert.equal(d.positive_short_unweighted_fraction,.25);});
test('AW-M01CH unresolved endpoint',()=>{assert.equal(d.actual_pooled_flux,null);assert.equal(d.accepted,null);});
