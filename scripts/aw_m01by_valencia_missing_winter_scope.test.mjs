import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01by_valencia_missing_winter_scope.json',import.meta.url),'utf8'));
test("missing season",()=>{const d=read();assert.equal(d.season_fog_L_m2_d.winter,null);assert.equal(d.actual_winter_yield,null)});
test("conditional calendar",()=>{const d=read();assert.ok(d.derived.synthetic_equal_season_annual_if_zero<d.published_annual_label&&d.derived.synthetic_equal_season_annual_if_seven>d.published_annual_label);assert.ok(Math.abs(d.derived.equal_three_season_avg-2.8333333333333335)<1e-9)});
test("unknown delivery",()=>{const d=read();assert.equal(d.actual_calendar_annual,null);assert.equal(d.accepted,null)});
