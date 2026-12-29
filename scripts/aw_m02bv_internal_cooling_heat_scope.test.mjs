import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bv_internal_cooling_heat_scope.json',import.meta.url),'utf8'));
test("thermal conversion",()=>{const d=read();assert(Math.abs(d.converted_thermal_kWh_kg[0]*3.6-7.7)<1e-10);assert(Math.abs(d.converted_thermal_kWh_kg[1]*3.6-30.4)<1e-10)});test("net water counterexample",()=>{const d=read();for(let i=0;i<4;i++)assert(Math.abs(d.toy.gross*d.toy.q-d.toy.cooling_loss_cases[i]-d.toy.net_sink[i])<1e-10)});test("no electric or net claims",()=>{const d=read();assert(d.actual_electric_SEC===null&&d.actual_cooling_loss===null&&d.actual_accepted===null)});
