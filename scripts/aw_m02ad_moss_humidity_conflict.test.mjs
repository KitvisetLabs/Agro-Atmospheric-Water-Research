import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02ad_moss_humidity_conflict.json',import.meta.url),'utf8'));
test('humidity denominator mismatch',()=>{const d=read();assert(d.body_uptake[2].g_g===d.abstract_uptake_g_g);assert(d.body_uptake[0].g_g!==d.abstract_uptake_g_g&&d.body_uptake[1].g_g!==d.abstract_uptake_g_g);assert(Math.abs(6.42/1.4-4.585714285714286)<1e-10);assert(Math.abs(6.42/2.43-2.641975308641975)<1e-10);});
test('conditional fraction per incident energy proxy',()=>{const d=read(),a=d.release.map(x=>x.fraction/(x.irradiance_kW_m2*d.release_duration_h));assert(Math.abs(a[0]-.5)<1e-10&&Math.abs(a[1]-.37)<1e-10&&Math.abs(a[2]-.2966666666666667)<1e-10);assert(a[0]>a[1]&&a[1]>a[2]);assert(d.actual_net_water===null&&d.actual_energy_kWh===null&&d.actual_local_L===null&&d.actual_quality===null);});
