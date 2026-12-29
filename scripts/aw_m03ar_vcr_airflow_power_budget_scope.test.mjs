import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ar_vcr_airflow_power_budget_scope.json',import.meta.url),'utf8'));
test('paired source rates imply higher mean power despite lower SEC',()=>{const{facts:f,derived:d}=read();assert(Math.abs(f.low_flow_kg_h*f.low_SEC_kWh_kg-d.low_implied_kW)<1e-12);assert(Math.abs(f.high_flow_kg_h*f.high_SEC_kWh_kg-d.high_implied_kW)<1e-12);assert(d.relative_power_change>.47&&d.relative_SEC_change<0&&d.relative_volume_change>.65);assert(d.synthetic_1kWh_budget_kg[1]>d.synthetic_1kWh_budget_kg[0]);assert(d.synthetic_200W_cap_admissible[0]&&!d.synthetic_200W_cap_admissible[1])});
test('humid endpoint and vibration claims kept separate',()=>{const{facts:f,derived:d,gates:g}=read();assert(Math.abs(d.humid_implied_kW-.31329)<1e-12);assert(!f.full_text_retrieved&&!f.direct_droplet_measurement);assert(Object.values(g).every(v=>!v))});
