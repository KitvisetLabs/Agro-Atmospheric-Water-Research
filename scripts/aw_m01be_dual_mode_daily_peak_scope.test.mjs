import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01be_dual_mode_daily_peak_scope.json',import.meta.url),'utf8'));
test('conditional peak sum',()=>{const d=read();const sum=d.dewPeakGcm2Day*d.dewAreaCm2+d.sorptionPeakGgDay*d.sorbentMassG;assert(Math.abs(sum-7.818)<1e-9);assert(Math.abs(sum-d.combinedDailyG-.028)<1e-9)});test('nearest displayed precision alone inadequate if same window',()=>{const d=read();const low=(d.dewPeakGcm2Day-.0005)*16+(d.sorptionPeakGgDay-.005);assert(Math.abs(low-7.805)<1e-9);assert(low>d.combinedDailyG+.005)});test('no matched peak or accepted volume',()=>{const d=read();assert(d.actualMatchedPeak===null&&d.actualUsable===null)})
