import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bi_atacama_fog_event_weight_scope.json',import.meta.url),'utf8'));
test("event fractions",()=>{const d=read();assert.equal(Object.values(d.cluster_counts).reduce((a,b)=>a+b,0),d.event_count);assert.ok(d.derived.dilute_event_fraction>.67)});
test("synthetic unequal volumes",()=>{const d=read();assert.ok(d.derived.synthetic_dilute_volume_fraction_low<d.derived.dilute_event_fraction);assert.ok(d.derived.synthetic_dilute_volume_fraction_high>d.derived.dilute_event_fraction)});
test("not water approval",()=>{const d=read();assert.equal(d.parameters.length,7);assert.equal(d.actual_volume_fraction,null);assert.equal(d.accepted,null)});
