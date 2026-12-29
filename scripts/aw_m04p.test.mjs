import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04p_water_electricity_coproduct.json',import.meta.url),'utf8'));
test("power not energy and water not co-measured",()=>{const d=read(),p=d.lab_power_W_m2,w=d.field_water_L_m2_sorbent_day;assert(Math.abs(p*.5-.295)<1e-9);assert(Math.abs(p*24-14.16)<1e-9);assert(Math.abs(p*3/1000*d.synthetic_tariff_USD_kWh/w-.00006666666666666667)<1e-9);assert(d.actual_power_Wh_day===null&&d.actual_area_ratio===null);});test("release fraction does not identify collection or crop quality",()=>{const d=read();assert(Math.abs(d.uptake_kg_kg.RH30*d.release_fraction-1.0406)<1e-9);assert(Math.abs(d.uptake_kg_kg.RH90*d.release_fraction-3.8958)<1e-9);assert(d.actual_quality===null&&d.local_water_L===null);});
