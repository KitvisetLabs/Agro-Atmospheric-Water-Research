import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ax_pollen_hydrogel_release.json',import.meta.url),'utf8'));
test('percentage points versus exponential',()=>{const d=read();const t=d.release_min,p=100*(1-d.residual_fraction)/t;assert(Math.abs(p-d.reported_avg_pct_points_min)<1e-12);assert(Math.abs(Math.pow(1-p/100,t)-d.residual_fraction)>.19)});test('conditional same-load exposure',()=>{const d=read();assert(Math.abs(d.uptake_g_g*(1-d.residual_fraction)-1.155)<1e-12);assert(Math.abs(d.light_kw_m2*d.release_min/60-2/3)<1e-12)});test('unknown collected output',()=>{const d=read();assert(d.actual_paired_liquid===null);assert(d.actual_cost===null)})
