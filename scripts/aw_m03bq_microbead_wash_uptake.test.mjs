import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bq_microbead_wash_uptake.json',import.meta.url),'utf8'));
test('paired uptake ratios',()=>{const d=read();assert(d.before_first_hour_g_g.every((v,i)=>Math.abs(d.after_first_hour_g_g[i]/v-d.relative_retained_uptake[i])<1e-12));assert(d.relative_retained_uptake.every(v=>v<1))});test('relative vs absolute metric',()=>{const d=read();assert(d.after_first_hour_g_g[0]>d.after_first_hour_g_g[2]);assert(d.relative_retained_uptake[0]<d.relative_retained_uptake[2])});test('separate immersion not salt mass',()=>{const d=read();assert(d.actual_salt_mass_loss===null&&d.actual_accepted_l===null)});
