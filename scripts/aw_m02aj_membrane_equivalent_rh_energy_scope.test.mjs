import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02aj_membrane_equivalent_rh_energy_scope.json',import.meta.url),'utf8'));
test('incident solar per raw equivalent yield and normalized WP',()=>{const d=read(),f=d.source_facts,r=d.result;f.output_kg_m2_day.forEach((q,i)=>{assert(Math.abs(f.solar_kWh_m2[i]/q-r.incident_kWh_kg[i])<1e-10);assert(Math.abs(q/(f.solar_kWh_m2[i]*3.6e6)*1e7-r.WP_e7[i])<1e-10);assert(Math.abs(f.experimental_SP_e7[i]/f.theoretical_SP_e7[i]-r.SP_fraction[i])<1e-10)});assert(r.incident_kWh_kg[2]>r.incident_kWh_kg[0]);});
test('prepared solution is not directly captured atmospheric mass',()=>{const d=read(),f=d.source_facts,r=d.result;const a=f.solar_area_cm2/10000;assert(Math.abs(f.mid_case_collected_g/1000/a-r.mid_gross_kg_m2)<1e-10);assert(Math.abs(f.mid_one_cycle_g*f.cycles[1]/1000/a-r.mid_repeated_equivalent_kg_m2)<1e-10);assert(f.prepared_solution&&f.ambient_intake_measured===null&&Object.values(d.gates).every(x=>!x));});
