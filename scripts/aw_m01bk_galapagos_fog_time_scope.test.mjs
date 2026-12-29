import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bk_galapagos_fog_time_scope.json',import.meta.url),'utf8'));
test('source time denominator contrast',()=>{const d=read();assert(Math.abs(d.conditional_mean_all48[0]-d.reported_mean_mm_day[0])>.5);assert(d.conditional_mean_all48.slice(1).every((v,i)=>Math.abs(v-d.reported_mean_mm_day[i+1])<.05))});test('implied days not actual',()=>{const d=read();assert(d.conditional_implied_days[0]>44&&d.conditional_implied_days[0]<45);assert(d.actual_collector_valid_days===null)});test('accepted unknown',()=>{const d=read();assert(d.actual_accepted_water===null)});
