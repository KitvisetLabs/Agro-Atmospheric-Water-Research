import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mv_chen_pangola_water_n_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.6991/JTLR.202409_57(3).0002");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.mean_pangola_dm_g_m2[3]/d.mean_pangola_dm_g_m2[0],2873/583);near(d.mean_pangola_dm_g_m2[3]-d.mean_pangola_dm_g_m2[2],218);near(d.n_recovery_pct[1]-d.n_recovery_pct[2],1.7);near(d.soil_n_final_pangola_pct/d.soil_n_initial_pct,5)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
