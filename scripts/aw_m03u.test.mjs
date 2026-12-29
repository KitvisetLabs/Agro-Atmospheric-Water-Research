import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03u_polymer_lab_cost.json',import.meta.url),'utf8'));
test('lab cost units and different cycle scope',()=>{const d=read(),near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(d.source_cost_USD_g*1000===190);assert(d.source_static_uptake_g_g[1]/d.source_static_uptake_g_g[0]===3);assert(near(d.source_static_uptake_g_g[2]/d.source_static_uptake_g_g[1],3.222222));assert(d.source_DVS_RH!==d.source_static_RH[2]&&!d.dynamic_same_as_static);assert(near(d.synthetic_cycles*.58,34.8));assert(near(190/(d.synthetic_cycles*.58),5.45977));assert(near(190/(d.synthetic_cycles*.58*.5),10.91954));assert(near(190/(d.synthetic_cycles*.18),17.59259));assert(d.actual_device_life===null&&d.actual_field_accepted_L===null&&d.actual_full_cost===null&&d.actual_local===null);});
