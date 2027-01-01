import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03jj_entezari_polymer_holdup_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03JJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.applthermaleng.2019.114109");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1-d.pvp_holdup_reduction[0],d.conditional_residual_holdup[0]);near(1-d.pvp_holdup_reduction[1],d.conditional_residual_holdup[1]);near(1+d.pvp_rate_increase_gt,d.conditional_rate_factor_gt);near(d.proto_water_g_g*d.illustrative_sorbent_kg,d.conditional_proto_water_kg);assert.equal(d.actual_daily_kg,null);assert.equal(d.actual_lcow,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
