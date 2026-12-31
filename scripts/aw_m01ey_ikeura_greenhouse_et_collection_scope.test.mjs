import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ey_ikeura_greenhouse_et_collection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M01EY source identity',()=>{assert.equal(d.id,'AW-M01EY');assert.equal(d.source,'https://doi.org/10.1007/s10333-026-01087-2');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M01EY arithmetic and adverse',()=>{near(100*(d.reported_cold_warm_collection_ratio_approx[0]-d.reported_cold_warm_collection_ratio_approx[1]),d.conditional_ratio_difference_pp);near(1-d.reported_cold_warm_collection_ratio_approx[1]/d.reported_cold_warm_collection_ratio_approx[0],d.conditional_relative_ratio_drop);near(d.synthetic_cold_ET_L*d.reported_cold_warm_collection_ratio_approx[0],d.synthetic_cold_collection_L);d.synthetic_warm_ET_L.forEach((v,i)=>near(v*d.reported_cold_warm_collection_ratio_approx[1],d.synthetic_warm_collection_L[i]));assert.ok(d.synthetic_warm_collection_L[0]<d.synthetic_cold_collection_L);near(d.synthetic_warm_collection_L[1],d.synthetic_cold_collection_L);assert.ok(d.synthetic_warm_collection_L[2]>d.synthetic_cold_collection_L);near(d.reported_cold_warm_collection_ratio_approx[0]/d.reported_cold_warm_collection_ratio_approx[1],d.conditional_equal_collection_ET_multiplier);assert.equal(d.actual_paired_ET_L,null);});
test('AW-M01EY evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
