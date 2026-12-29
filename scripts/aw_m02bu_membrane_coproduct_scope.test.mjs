import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bu_membrane_coproduct_scope.json',import.meta.url),'utf8'));
test("units and saving",()=>{const d=read();assert(d.derived.water_kWh_kg[1]===.3125);assert(Math.abs(d.derived.water_saving_pct-38.8977777778)<1e-8)});test("different coproducts",()=>{const d=read();assert(d.derived.air_saving_pct<d.derived.water_saving_pct)});test("model not measured",()=>{const d=read();assert(d.class==="modeled_system_energy"&&d.actual_wallplug===null&&d.actual_accepted===null&&d.full_cost===null)});
