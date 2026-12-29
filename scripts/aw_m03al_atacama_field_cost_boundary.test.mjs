import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03al_atacama_field_cost_boundary.json',import.meta.url),'utf8'));
test('field output and incident thermal energy not electrical SEC',()=>{const d=read(),f=d.field,r=d.result;assert(Math.abs(f.atacama.L_m2_day/f.cambridge.L_m2_day-r.field_ratio)<1e-10);[f.cambridge,f.atacama].forEach((x,i)=>assert(Math.abs(x.solar_W_m2/1000*x.sun_hours/x.L_m2_day-r.incident_solar_kWh_L[i])<1e-10));assert(r.incident_solar_kWh_L[1]>r.incident_solar_kWh_L[0]);});
test('capex-only sensitivity is not LCOW or quality pass',()=>{const d=read();d.scenarios.forEach((s,i)=>assert(Math.abs(s.capex/(s.rate*s.days*s.years*s.duty*s.q)-d.result.capex_only_USD_L[i])<1e-10));assert(d.result.capex_only_USD_L[2]>d.result.capex_only_USD_L[1]&&d.field.source_exception.length===2);assert(d.field.cost_intro_USD_m2[0]!==d.field.cost_discussion_USD_m2[0]);assert(Object.values(d.gates).every(x=>!x));});
