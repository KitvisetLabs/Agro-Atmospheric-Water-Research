import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03al_fakfak_weather_mix_cost.json',import.meta.url),'utf8'));
test('conditional mixture crossover',()=>{const d=read(),p=d.cloud_share_crossover; const y=a=>a[0]+p*(a[1]-a[0]);assert(Math.abs(y(d.stratum_mean_65_ml)/y(d.stratum_mean_85_ml)-d.toy_cost_ratio_65_85)<1e-12);assert(p>0&&p<1)});test('same gross winner cost switches',()=>{const d=read();assert(d.stratum_mean_65_ml[0]/d.stratum_mean_85_ml[0]>d.toy_cost_ratio_65_85);assert(d.stratum_mean_65_ml[1]/d.stratum_mean_85_ml[1]<d.toy_cost_ratio_65_85);assert(d.gross_ratio_observed_nonrain<d.toy_cost_ratio_65_85)});test('not actual economics',()=>{const d=read();assert(d.actual_cost===null&&d.actual_weather_distribution===null&&d.actual_accepted_l===null)});
