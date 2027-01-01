import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ip_zhou_spiral_array_and_pinning_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsami.6c11445");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_g_cm2_h*10,d.normalized_kg_m2_h);near(1-d.reported_pinning_mg[1]/d.reported_pinning_mg[0],d.conditional_reduction);assert.equal(d.array_side_count**2,d.array_count);near(d.array_g_h/d.array_count,d.conditional_g_h_per_rod);near(d.array_g_h/d.reported_g_cm2_h,d.conditional_matched_equivalent_cm2);assert.equal(d.actual_projected_area_cm2,null);assert.equal(d.actual_field_tank_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
