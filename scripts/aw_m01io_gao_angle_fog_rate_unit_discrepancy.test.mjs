import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01io_gao_angle_fog_rate_unit_discrepancy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nature.com/articles/s41378-026-01240-1.pdf#page=10");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_90_g_cm2_h*10,d.normalized_90_kg_m2_h);near(d.reported_15_mg_cm2_h*.01,d.normalized_15_kg_m2_h);near(d.normalized_90_kg_m2_h/d.normalized_15_kg_m2_h,d.conditional_ratio);near((d.conditional_ratio-1)*100,d.conditional_improvement_pct);near(d.reported_90_g_cm2_h/(1+d.reported_improvement_pct/100),d.implied_15_g_cm2_h);assert.equal(d.actual_corrected_angle_rate,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
