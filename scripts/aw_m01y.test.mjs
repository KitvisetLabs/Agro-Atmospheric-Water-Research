import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01y_fog_day_cost.json',import.meta.url),'utf8'));
test("fog occurrence conditional calendar denominator",()=>{const d=read(),days=d.weeks*7,vol=d.best_site_fog_days*d.estimated_L_m2_fog_day;assert(days===49&&vol===12);assert(Math.abs(vol/days-12/49)<1e-9);assert(Math.abs(days/d.best_site_fog_days-49/6)<1e-9);assert(!d.source_collection_measured);});test("unchanged numerator scenarios are not fee observations",()=>{const d=read(),mult=d.weeks*7/d.best_site_fog_days;assert(Math.abs(d.source_scenario_USD_L[0]*mult-.4083333333333333)<1e-9);assert(Math.abs(d.source_scenario_USD_L[1]*mult-.8166666666666667)<1e-9);assert(d.actual_accepted_L===null&&d.actual_cost===null&&d.local_actual===null);});
