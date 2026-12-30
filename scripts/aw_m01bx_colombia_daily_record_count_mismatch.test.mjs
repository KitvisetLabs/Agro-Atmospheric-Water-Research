import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bx_colombia_daily_record_count_mismatch.json',import.meta.url),'utf8'));
test("aggregate count and moments",()=>{const d=read();let n=d.blocks.reduce((s,x)=>s+x.n,0),v=d.blocks.reduce((s,x)=>s+x.sum,0),ss=d.blocks.reduce((s,x)=>s+x.sum2,0);assert.equal(n,52);assert.equal(v,d.derived.sum_L);assert.ok(Math.abs(Math.sqrt((ss-v*v/n)/(n-1))-d.derived.sample_sd_L)<1e-9)});
test("stated count contradiction",()=>{const d=read();assert.notEqual(d.stated_days,d.listed_days);assert.equal(d.actual_missing_day,null);assert.equal(d.derived.mean_L.toFixed(2),"43.26")});
test("area and acceptance scope",()=>{const d=read();assert.ok(d.derived.author_area_for_100>d.derived.mean_area_for_100);assert.equal(d.actual_accepted,null)});
