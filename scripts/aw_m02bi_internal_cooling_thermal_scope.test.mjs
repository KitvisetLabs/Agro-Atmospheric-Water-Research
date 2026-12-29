import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bi_internal_cooling_thermal_scope.json',import.meta.url),'utf8'));
test('units convert heat only',()=>{const d=read();assert(d.thermal_mj_kg_water.every((x,i)=>Math.abs(x/3.6-d.thermal_kwh_kg_water[i])<1e-12));assert(d.electric_kwh_kg===null)});test('conditional heat price',()=>{const d=read();assert(d.thermal_kwh_kg_water.every((x,i)=>Math.abs(x*d.hypothetical_heat_price_per_kwh-d.hypothetical_heat_cost_kg[i])<1e-12))});test('no full cost or cooling source',()=>{const d=read();assert(d.actual_total_cost===null&&d.cooling_makeup_water===null)});
