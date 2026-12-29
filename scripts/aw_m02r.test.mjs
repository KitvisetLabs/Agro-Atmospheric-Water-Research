import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02r_starch_sorbent_cost.json',import.meta.url),'utf8'));
test('paired kinetics and conditional cost',()=>{const d=read(),r=d.initial_rate_mg_g_min,c=d.saturated_capacity_g_g,near=(a,b,t=.0001)=>Math.abs(a-b)<t;assert(near((r[1]/r[0]-1)*100,124.677419));assert(near((c[1]/c[0]-1)*100,58.064516));assert(near(c[0]*1000/r[0],150));assert(near(c[1]*1000/r[1],105.527638));assert(d.other_condition_capacity_g_g!==c[1]);assert(d.other_condition_RH!==d.field_avg_RH);assert(d.reported_field_kg_m2_day===.99);assert(d.source_cost_denominator_unverified);assert(near(.46/(1.47*.5*1),.62585034));assert(near(.46/(1.47*.5*100),.00625850));assert(near(.46/(1.47*1*100),.00312925));assert(Object.values(d.actual_local).every(x=>x===null));});
