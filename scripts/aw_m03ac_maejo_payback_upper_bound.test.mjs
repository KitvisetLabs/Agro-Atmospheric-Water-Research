import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ac_maejo_payback_upper_bound.json',import.meta.url),'utf8'));
test('zero-cost and energy-only model bounds',()=>{const d=read(),v=d.days_year*d.hours_day*d.scenario_L_hour[1],gross=v*d.scenario_THB_L[1];assert(v===9000&&gross===36000);assert(d.capex_THB/gross>d.reported_payback_years[0]);assert(Math.abs(d.capex_THB/gross-2.7777777777777777)<1e-10);const minE=d.reported_SEC_kWh_L[0]*d.historical_kWh_THB;assert(Math.abs(minE-2.352)<1e-10);assert(Math.abs(v*(4-minE)-14832)<1e-8);assert(d.capex_THB/(v*(4-minE))>6.7);});
test('paid labor and scope controls',()=>{const d=read();assert(d.source_labor_THB_day*d.days_year===102000);assert(102000>36000);assert(Math.abs(d.power_high_kW*d.hours_day*d.days_year*d.historical_kWh_THB-23027.76)<1e-8);assert(d.actual_local_L===null&&d.actual_local_cost===null&&d.actual_quality===null&&d.source_labor_excluded);});
