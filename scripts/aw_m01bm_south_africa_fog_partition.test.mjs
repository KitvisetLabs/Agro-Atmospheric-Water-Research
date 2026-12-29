import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bm_south_africa_fog_partition.json',import.meta.url),'utf8'));
test("partition arithmetic",()=>{const d=read();assert(Object.values(d.reported).every((r,i)=>Math.abs(r.total_l*r.fog_share-d.conditional_fog_l[i])<1e-6))});test("fraction correction changes ratio",()=>{const d=read();assert(d.conditional_fog_l[1]/d.conditional_fog_l[0]>d.reported.coastal.total_l/d.reported.school.total_l)});test("no extrapolation",()=>{const d=read();assert(d.actual_daily_fog===null&&d.actual_accepted===null)});
