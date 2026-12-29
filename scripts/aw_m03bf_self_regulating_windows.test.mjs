import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m03bf_self_regulating_windows.json',import.meta.url),'utf8'));
test('all three measured durations',()=>{const d=read();assert(d.rows.reduce((s,x)=>s+x.h,0)===84);assert(Math.abs(d.rows[0].kwh/d.rows[0].l-0.8773109244)<1e-9)});test('pooled energy not mean of SEC',()=>{const r=read().rows;const p=r.reduce((s,x)=>s+x.kwh,0)/r.reduce((s,x)=>s+x.l,0);assert(Math.abs(p-24.84/23.4)<1e-9);assert(Math.abs(p-r.reduce((s,x)=>s+x.kwh/x.l,0)/3)>.1)});test('quality crossover',()=>{const d=read();assert(Math.abs((d.rows[1].kwh/d.rows[1].l)/(d.rows[2].kwh/d.rows[2].l)-9/14)<1e-9);assert(d.acceptance===null&&d.annual===null)});
