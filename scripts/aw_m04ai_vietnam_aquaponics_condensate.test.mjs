import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04ai_vietnam_aquaponics_condensate.json',import.meta.url),'utf8'));
test('unit counts and daily makeup',()=>{const d=read();assert(d.treatments*d.replicates===d.tanks);assert(d.days/7===14);assert(d.hot_l_week[0]/7===12);assert(d.hot_l_week[1]/7>13.28)});test('seasonal lower contrast',()=>{const d=read();assert(d.hot_l_week[0]/d.rain_l_week_upper_exclusive===2.1);assert((d.hot_l_week[0]-d.rain_l_week_upper_exclusive)/d.tank_l===.044)});test('outcome scope',()=>{const d=read();assert(d.fish_survival===1);assert(d.equivalence_margin===null);assert(d.actual_pangola_acceptance===null);assert(d.actual_water_cost===null)})
