import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {compareUptake,linkedRecovery} from './aw_m02_source_link.mjs';
const j=JSON.parse(readFileSync(new URL('../models/aw_m02_source_link_fixtures.json',import.meta.url),'utf8'));
for(const x of j.comparisons)test(x.id,()=>assert.deepEqual(compareUptake(x.a,x.b),x.result));
for(const x of j.recoveries)test(x.id,()=>assert.deepEqual(linkedRecovery(x.ads,x.release,x.collection),x.result));
test('every recovery lacks net usable water',()=>assert.ok(j.recoveries.every(x=>x.result.net_usable_L===null)));
