import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mj_suzuki_pangola_hay_service_energy.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/jarq/42/2/42_123/_article");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.digestible_mj_kg_dm-d.metabolizable_mj_kg_dm,d.conditional_gap_mj_kg_dm);near(d.metabolizable_mj_kg_dm/d.digestible_mj_kg_dm,d.conditional_me_de_ratio);assert.equal(d.steers,4);assert.equal(d.irrigation_water_l,null);assert.equal(d.local_hay_mj,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
