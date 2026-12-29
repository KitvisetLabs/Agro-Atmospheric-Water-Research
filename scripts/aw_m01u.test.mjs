import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=()=>JSON.parse(readFileSync(new URL('../docs/aw_m01u_hybrid_fiber_collection.json',import.meta.url),'utf8'));
test('gross rate and collected fraction counterexample',()=>{const d=read(),r=d.gross_rate_mg_cm2_h,f=d.synthetic_collected_share,near=(a,b,t=.00001)=>Math.abs(a-b)<t;assert(near((r.hybrid/r.TPU-1)*100,69.333333));assert(near((r.hybrid/r.CA-1)*100,71.621622));assert(near(r.hybrid*.01,1.27));assert(near(r.hybrid*.01*d.duration_h,3.175));assert(d.hybrid_gross_includes_retained);assert(d.saturation_h_approx<d.duration_h);assert(r.hybrid>r.TPU&&r.hybrid*f.hybrid<r.TPU*f.TPU);assert(near(r.hybrid*f.hybrid,63.5));assert(near(r.TPU*f.TPU,67.5));assert(d.mechanical_MPa.hybrid>d.mechanical_MPa.TPU&&d.hybrid_toughness_relative_approx<1);assert(Object.values(d.actual_field).every(x=>x===null));});
