import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ba_directional_cooling_yield.json',import.meta.url),'utf8'));
test('daily result versus average',()=>{const d=read();assert(Math.abs(d.outdoorDailyKgM2-d.averageDailyKgM2-.38)<1e-9);assert(Math.abs(d.averageDailyKgM2/d.outdoorDailyKgM2-87/106)<1e-9)});test('conditional area not farm sizing',()=>{const d=read();assert(Math.abs((100/d.averageDailyKgM2)/(100/d.outdoorDailyKgM2)-106/87)<1e-9)});test('material and field endpoints cannot close',()=>{const d=read();assert(Math.abs(d.materialUptakeKgM2/d.materialHours-.48)<1e-9);assert(d.areaBasisMatched===null&&d.quality===null&&d.lifetime===null)});
