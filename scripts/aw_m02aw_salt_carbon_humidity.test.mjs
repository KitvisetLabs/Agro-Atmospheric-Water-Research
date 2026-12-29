import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02aw_salt_carbon_humidity.json',import.meta.url),'utf8'));
test('humidity interpolation',()=>{const d=read(),[a,b,c]=d.uptake_g_g;assert(Math.abs((a+c)/2-.775)<1e-10);assert(Math.abs((a+c)/2-b-.025)<1e-10);assert((c-b)>(b-a))});test('conditional irradiance exposure',()=>{const d=read();assert(d.light_kw_m2===2);assert(d.light_kw_m2*.5===1);assert(d.actual_release_duration===null)});test('material versus field',()=>{const d=read();assert(d.actual_field_liquid===null);assert(d.actual_cost===null);assert(d.surface_c===85)})
