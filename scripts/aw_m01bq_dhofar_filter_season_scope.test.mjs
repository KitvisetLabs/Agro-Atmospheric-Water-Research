import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bq_dhofar_filter_season_scope.json',import.meta.url),'utf8'));
test("period daily arithmetic",()=>{const d=read();assert(Math.abs(d.derived.ac_period_daily*76-d.reported.ac_total_l_m2)<1e-7&&Math.abs(d.derived.green_period_daily*76-d.reported.green_total_l_m2)<1e-7&&Math.abs(d.derived.al_period_daily*76-d.reported.al_total_l_m2)<1e-7)});test("season gross ranking",()=>{const d=read();assert(d.derived.ac_period_daily>d.derived.green_period_daily&&d.derived.green_period_daily>d.derived.al_period_daily)});test("partition and annual held",()=>{const d=read();assert(d.rain_partition===null&&d.annual_collection===null&&d.actual_accepted===null)});
