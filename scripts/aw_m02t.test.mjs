import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02t_pv_six_day_energy.json',import.meta.url),'utf8'));
test("table aggregate ratios are distinct from headline SEC",()=>{const d=read(),t=d.total_derived;assert(d.cycles===d.days*4);assert(Math.abs(t.ESA_kWh/t.water_kg-10.67798353909465)<1e-9);assert(Math.abs((t.pv_kWh+t.battery_kWh)/t.water_kg-11.50925925925926)<1e-9);assert(Math.abs(t.pv_kWh/(t.pv_kWh+t.battery_kWh)-.21721641190667743)<1e-9);assert(t.ESA_kWh/t.water_kg>d.source_abstract_SEC_winter);});test("zero output must stay in energy accounting",()=>{const d=read(),t=d.total_derived,z=d.zero_water_event;assert((t.ESA_kWh-z.ESA_kWh)/t.water_kg<t.ESA_kWh/t.water_kg);assert(Math.abs(z.ESA_kWh/t.water_kg-.39506172839506176)<1e-9);assert(d.actual_full_system_kWh===null&&d.actual_battery_charge_origin===null&&d.actual_accepted_water_kg===null);});
