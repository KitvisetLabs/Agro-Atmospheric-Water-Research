import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01af_paper_field_duty.json',import.meta.url),'utf8'));
test('hourly rate and hypothetical calendar denominator',()=>{const d=read(),r=d.reported_g_m2_device_h/1000;assert(Math.abs(r*24-.3192)<1e-10);assert(Math.abs(r*8-.1064)<1e-10);assert(Math.abs(r*24*d.field_days-4.788)<1e-10);assert(Math.abs(r*8*d.field_days-1.596)<1e-10);assert(Math.abs((r*24)/(r*8)-3)<1e-10);});
test('material and device boundaries',()=>{const d=read();assert(d.material_80pct_uptake_min+d.material_release_min===29);assert(d.actual_operating_hours===null&&d.actual_energy_kWh===null&&d.actual_material_cost===null&&d.actual_local_L===null&&d.actual_accepted_water===null);});
