import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03af_co_product_allocation.json',import.meta.url),'utf8'));
test('unit conversion and attribution sensitivity',()=>{const d=read(),k=d.reported_MJ_kg/3.6;assert(k===1.5);assert(Math.abs(k*1000*d.synthetic_USD_kWh-75)<1e-10);assert(75/d.reported_model_USD_m3[1]===375);assert(Math.abs(d.reported_model_USD_m3[1]/(k*1000)-.00013333333333333334)<1e-12);assert(Math.abs(d.reported_model_USD_m3[0]/(k*1000)-.13266666666666665)<1e-12);});
test('model scope hold',()=>{const d=read();assert(d.model_allocation_method===null&&d.actual_local_L===null&&d.actual_energy_kWh===null&&d.actual_cost===null);});
