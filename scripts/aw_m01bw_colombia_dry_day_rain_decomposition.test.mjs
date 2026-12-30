import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bw_colombia_dry_day_rain_decomposition.json',import.meta.url),'utf8'));
test("conditional mixed balance",()=>{const d=read();assert.ok(Math.abs((1-d.synthetic_rain_day_fraction)*d.dry_day_june_L_m2_d+d.synthetic_rain_day_fraction*d.derived.synthetic_rain_day_mixed-d.mixed_june_L_m2_d)<1e-9)});
test("non-identifiability",()=>{const d=read();let m=d.derived.synthetic_rain_day_mixed;assert.ok(m-5>m-7&&m-7>=0);assert.equal(d.actual_rain_only_L,null);assert.equal(d.actual_june_rain_day_fraction,null)});
test("source approximation not acceptance",()=>{const d=read();assert.ok(Math.abs(d.author_rain_L_m2/d.author_rain_gauge_mm-d.derived.author_gauge_ratio)<1e-9);assert.equal(d.accepted,null)});
