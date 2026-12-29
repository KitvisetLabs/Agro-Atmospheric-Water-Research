import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01at_kutch_ridge_scale.json',import.meta.url),'utf8'));
test('area and comparator',()=>{const d=read(),s=d.small_totals_ml.reduce((a,b)=>a+b,0)/4000;assert(Math.abs(s-16.548)<1e-10);assert(Math.abs(d.large_l/d.area_m2-7.7)<1e-10);assert(d.large_l/d.area_m2/s>0.46&&d.large_l/d.area_m2/s<0.47)});test('trough assumption',()=>{const d=read(),s=d.small_totals_ml.reduce((a,b)=>a+b,0)/4000;assert(d.large_l/(d.area_m2-d.trough_m2)/s>0.58);assert(d.actual_trough_contribution===null);assert(d.source_fraction!==1-d.source_lower)});test('time boundary',()=>{const d=read();assert(d.december_missing);assert(d.large_l/d.area_m2/365<0.022);assert(d.source_daily_label===7.7)})
