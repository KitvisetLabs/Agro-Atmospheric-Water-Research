import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m04bf_kashan_metal_decimal_scope.json',import.meta.url),'utf8'));
test("Cd decimal contradiction",()=>{const d=read(),m=d.cd_group.reduce((a,b)=>a+b,0)/4;assert(Math.abs(m-d.derived_cd_equal_mean)<1e-12);assert(Math.abs(m/d.cd_body-10)<1e-10);assert(m>d.cd_historical_limit&&d.cd_body<d.cd_historical_limit)});test("dates disagree",()=>{const d=read();assert(d.date_abstract!==d.date_methods&&d.samples===72)});test("no actual accepted",()=>{const d=read();assert(d.actual_accepted===null&&d.raw_samples===null)});
