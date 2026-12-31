import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hk_cui_titanium_fog_feed_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S2352940725002112");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++)near(d.reported_kg_m2_h/(1+d.reported_gain_percent[i]/100),d.conditional_baselines[i]);near(d.reported_fog_feed_ml_h/1000/d.reported_kg_m2_h,d.conditional_feed_only_area_bound_m2);assert.ok(d.conditional_baselines.every(v=>v<d.reported_kg_m2_h));});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
