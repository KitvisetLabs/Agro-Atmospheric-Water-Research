import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03jj_taylor_pangola_forage_quality_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03JJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1080/00288233.1976.10420979");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.leaf_single_pct/100*d.leaf_cp_pct+(1-d.leaf_single_pct/100)*d.stem_cp_pct,d.conditional_single_cp_pct);near(d.leaf_season_pct/100*d.leaf_cp_pct+(1-d.leaf_season_pct/100)*d.stem_cp_pct,d.invalid_season_cp_proxy_pct);near(d.leaf_dmd_pct-d.stem_dmd_pct,5.1);assert.equal(d.actual_irrigation_dm_quality,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
