import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03az_kothara_mixed_source_budget.json',import.meta.url),'utf8'));
test('paired mixed fraction',()=>{const d=read(),[a,b]=d.dew_range_mm;assert(a/(a+d.rain_scenario_mm)===.0625);assert(Math.abs(b/(b+d.rain_scenario_mm)-1/13)<1e-12)});test('conditional annual target normalization',()=>{const d=read(),[a,b]=d.dew_range_mm,T=d.rated_process_l_day*d.scenario_days;assert(T===182500);assert(T/b===7300&&T/a===9125);assert(T/(b+d.rain_scenario_mm)>561&&T/(a+d.rain_scenario_mm)<571)});test('not actual scale',()=>{const d=read();assert(d.actual_annual_processed===null);assert(d.actual_accepted_dew===null);assert(d.scenario_acceptance===1)})
