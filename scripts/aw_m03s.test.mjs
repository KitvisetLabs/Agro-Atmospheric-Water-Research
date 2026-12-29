import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03s_silica_continuous_cost.json',import.meta.url),'utf8'));
test('conditional cost boundary',()=>{const d=read(),e=d.reported_energy_kWh_kg,c=d.reported_cost_USD_L,near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(near(d.reported_yield_kg_kg_day*e,1.9494));assert(near(e*d.reported_thermal_eff,.6327));assert(near(c/e,.19298246));assert(near(e*d.synthetic_tariffs[0],.171));assert(near(e*d.synthetic_tariffs[1],.4275));assert(e*d.synthetic_tariffs[0]<c&&e*d.synthetic_tariffs[1]>c);assert(near(c-e*d.synthetic_tariffs[0],.159));assert(near(e*d.synthetic_tariffs[0]/d.synthetic_acceptance[1],.342));assert(e*d.synthetic_tariffs[0]/.5>c);assert(d.actual_tariff===null&&d.actual_energy_boundary===null&&d.actual_life===null&&d.actual_quality===null&&d.actual_local===null);});
