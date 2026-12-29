import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bn_mirleft_dew_event_scope.json',import.meta.url),'utf8'));
test("calendar and event means distinct",()=>{const d=read();assert(d.derived.dew_per_event>d.derived.dew_calendar&&d.reported.period_days===366)});test("fog inclusion changes relative supplement",()=>{const d=read();assert(d.derived.dew_rain_ratio<.4&&d.derived.dew_fog_rain_ratio>.4)});test("different physical areas not combined",()=>{const d=read();assert(d.actual_common_area_yield===null&&d.actual_accepted===null)});
