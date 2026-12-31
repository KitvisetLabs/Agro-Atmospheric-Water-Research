import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hh_zhao_liu_topological_fog_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S030094402600473X");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_cm2_h*.01,d.conditional_kg_m2_h);near(d.rate_mg_cm2_h*d.synthetic_area_cm2/1000,d.conditional_g_h);near(d.channel_um/1000,.05);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
