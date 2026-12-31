import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hj_shakouri_starch_latent_effectiveness_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsomega.9b00755");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.cyclic_latent_pct-d.estimated_step_latent_pct,d.delta_pp);near(Math.min(d.cyclic_latent_pct+d.reported_plusminus_pp,d.estimated_step_latent_pct+d.reported_plusminus_pp)-Math.max(d.cyclic_latent_pct-d.reported_plusminus_pp,d.estimated_step_latent_pct-d.reported_plusminus_pp),d.interval_overlap_pp);near(d.cpb05_uptake_wt_pct/d.native_uptake_wt_pct-1,d.relative_uptake_gain);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
