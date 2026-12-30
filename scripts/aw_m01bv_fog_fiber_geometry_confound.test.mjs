import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01bv_fog_fiber_geometry_confound.json',import.meta.url),'utf8'));
test("ideal width ratio",()=>{const d=read();assert.equal(d.derived.spun_over_mono,200/150);assert.equal(d.derived.multi_over_mono,220/150)});
test("equal-efficiency negative control",()=>{const d=read();assert.equal((d.diameter_um.spun/d.diameter_um.mono)/d.derived.spun_over_mono,1)});
test("field and quality held",()=>{const d=read();assert.equal(d.field_yield,null);assert.equal(d.matched_projected_area_yield,null);assert.equal(d.accepted,null)});
