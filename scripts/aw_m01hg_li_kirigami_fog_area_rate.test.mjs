import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hg_li_kirigami_fog_area_rate.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S1385894726020231");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_cm2_h*10000/1000000,d.conditional_kg_m2_h);near(d.rate_mg_cm2_h*d.synthetic_area_cm2/1000,d.conditional_g_h);assert.ok(d.conditional_g_h<d.rate_mg_cm2_h);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
