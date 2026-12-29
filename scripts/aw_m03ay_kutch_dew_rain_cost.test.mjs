import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03ay_kutch_dew_rain_cost.json',import.meta.url),'utf8'));
test('conditional model cost',()=>{const d=read();assert(Math.abs(d.model_annual_dew_usd/d.assumed_dew_l-.0742857142857)<1e-10);assert(d.model_annual_dew_usd/d.measured_dew_l>.079);assert(d.actual_accepted_l===null)});test('source separation',()=>{const d=read();assert(d.model_combined_usd/(d.assumed_dew_l+d.scenario_rain_l)<.0064);assert(d.model_combined_usd/d.assumed_dew_l>.082);assert(d.scenario_rain_l>d.assumed_dew_l)});test('cost omissions',()=>{const d=read();assert(d.electricity_excluded);assert(d.installation_excl_labor_usd===3100);assert(d.foil_usd/d.foil_years[0]>d.foil_usd/d.foil_years[1])})
