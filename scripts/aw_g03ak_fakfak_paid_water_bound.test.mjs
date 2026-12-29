import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_g03ak_fakfak_paid_water_bound.json',import.meta.url),'utf8'));
test('historical price denominator',()=>{const d=read();assert(d.historical_purchase_idr.every((x,i)=>x/d.purchase_l===d.historical_idr_per_l[i]))});test('conditional avoided cost gross only',()=>{const d=read();assert(d.recorded_collected_l.every((v,i)=>d.historical_idr_per_l.every((p,j)=>Math.abs(v*p-d.hypothetical_displacement_idr[i][j])<1e-10)))});test('no price or purchase proof',()=>{const d=read();assert(d.actual_accepted_l===null&&d.actual_paid_cost===null&&d.actual_current_price===null)});
