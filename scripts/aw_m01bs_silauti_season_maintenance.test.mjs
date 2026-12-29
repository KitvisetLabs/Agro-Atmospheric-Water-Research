import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bs_silauti_season_maintenance.json',import.meta.url),'utf8'));
test("range arithmetic",()=>{const d=read();assert(d.toy.raw_L_d[0]===d.reported.seasonal_low*d.toy.area&&d.toy.raw_L_d[1]===d.reported.seasonal_high*d.toy.area)});test("season ratio",()=>{assert(Math.abs(read().toy.rate_ratio-5/1.8)<1e-12)});test("no conditional water acceptance",()=>{const d=read();assert(d.reported.monsoon_mixed&&d.fog_only===null&&d.accepted===null&&d.lcow===null)});
