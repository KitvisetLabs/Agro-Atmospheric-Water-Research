import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bd_biomass_collection_crossover.json',import.meta.url),'utf8'));
test('actual straw matching and conditional raw release',()=>{const d=read();assert(Math.abs(d.straw.outdoorUptake*d.straw.collectedFraction-.5589)<1e-9);assert(Math.abs(d.raw.highRHUptake*d.raw.toyRelease-1.088)<1e-9)});test('conditional raw conversion threshold',()=>{const d=read();const t=d.straw.outdoorUptake*d.straw.collectedFraction/(d.raw.highRHUptake*d.raw.toyRelease);assert(Math.abs(t-5589/10880)<1e-9);assert(.5<t&&.6>t)});test('no measured comparative ranking',()=>{const d=read();assert(!d.actualSameConditions&&d.actualPaidCost===null&&d.actualRawCollected===null)})
