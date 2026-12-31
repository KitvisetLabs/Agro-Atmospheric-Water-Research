import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gu_yu_fog_net_sample_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jmst.org/EN/article/downloadArticleFile.do?attachType=PDF&id=29446#page=7");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_h_cm2*d.sample_cm2/1000,d.conditional_sample_g_h);near(d.conditional_sample_g_h/d.humidifier_ml_h,d.conditional_ratio);assert.equal(d.actual_efficiency,null);assert.equal(d.installed_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
