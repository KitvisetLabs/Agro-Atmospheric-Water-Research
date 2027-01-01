import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ix_fuji_fog_rain_mix_ammonium_censor.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04IX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/analscisp/17icas/0/17icas_0_i809/_pdf#page=2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.precip_n.reduce((a,b)=>a+b),18);near(d.fog_sampler_n.reduce((a,b)=>a+b),24);for(let i of [0,1,3])near(d.nh4_fog_sampler_umol_l[i]/d.nh4_precip_umol_l[i],d.conditional_ratios[i]);assert.equal(d.nh4_fog_sampler_umol_l[2],null);assert.equal(d.conditional_ratios[2],null);assert.equal(d.pure_fog_concentration,null);assert.equal(d.local_accepted_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
