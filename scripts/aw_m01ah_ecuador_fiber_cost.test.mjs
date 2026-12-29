import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01ah_ecuador_fiber_cost.json',import.meta.url),'utf8'));
test('month sum and conditional area/calendar denominator',()=>{const d=read(),s=a=>a.reduce((x,y)=>x+y,0),a=s(d.saran_L),b=s(d.jute_L);assert(Math.abs(a-43.5)<1e-10&&Math.abs(b-45.9)<1e-10);assert(Math.abs(b/a-1.0551724137931033)<1e-10);assert(Math.abs(a/(d.area_each_m2*d.synthetic_full_calendar_days)-.31521739130434784)<1e-10);assert(1.06/b>1/a);});
test('nonsignificant does not establish equality',()=>{const d=read();assert(d.reported_p>.05);assert(d.actual_operating_days===null&&d.actual_local_L===null&&d.actual_cost===null&&d.actual_quality===null);});
