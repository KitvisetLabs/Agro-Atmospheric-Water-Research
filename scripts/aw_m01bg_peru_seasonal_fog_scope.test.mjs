import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bg_peru_seasonal_fog_scope.json',import.meta.url),'utf8'));
test('season daily means',()=>{const d=read();assert(Math.abs(d.rainy_total_l/d.days_each-d.rainy_mean)<1e-12);assert(Math.abs(d.dry_total_l/d.days_each-d.dry_mean)<1e-12)});test('relative period output',()=>{const d=read();assert(Math.abs(d.dry_mean/d.rainy_mean-d.dry_rainy_ratio)<1e-12);assert(d.dry_rainy_ratio<.6)});test('unknown accepted annual output',()=>{const d=read();assert(d.mesh_area===null&&d.actual_accepted_l===null&&d.annual_yield===null)});
