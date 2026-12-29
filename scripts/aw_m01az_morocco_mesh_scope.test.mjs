import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01az_morocco_mesh_scope.json',import.meta.url),'utf8'));
test('event/day denominators distinct',()=>{const d=read();assert(d.events[0]+d.events[1]===300);assert(Math.abs(d.fogDays/d.observedDays-245/554)<1e-10);assert(d.fogDays!==300)});test('material cost hurdle',()=>{const d=read();const single=100+20+30;const dual=100+20*d.dualMeshFactor+30*d.dualGridFactor;assert(single===150&&dual===190);assert(Math.abs(dual/single-19/15)<1e-10)});test('rain flags are not water fraction',()=>{const d=read();assert(d.actualFogOnly===null&&d.actualCost===null);assert(d.likelyRainEventFractions[1]!==d.likelyRainDayFractions[1])});
