import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m02bp_sahu_operating_time_scope.json',import.meta.url),'utf8'));
test("operating versus elapsed duration",()=>{const d=read();assert(d.reported.operating_minutes.reduce((a,b)=>a+b,0)===28&&d.derived.conditional_active_hour_kg>1.6)});test("mean volume versus reported mass held",()=>{const d=read();assert(Math.abs(d.derived.volume_from_rate_ml-1360.8)<1e-7&&d.derived.volume_from_rate_ml!==1600)});test("model scaling conditional",()=>{const d=read();assert(Math.abs(d.reported.june_modeled_day_kg*30-d.reported.modeled_month_kg)<1e-7&&d.reported.units*d.reported.modeled_month_kg===d.reported.june_campus_modeled_kg&&d.actual_monthly_delivery===null)});
