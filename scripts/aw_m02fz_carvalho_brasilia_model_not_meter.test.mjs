import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fz_carvalho_brasilia_model_not_meter.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://eventos.antac.org.br/sispred/pt_BR/article/download/8153/6023/34564#page=1");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<5;i++)assert.ok(Math.abs(d.TR[i]*d.assumed_load_fraction*d.source_factor_L_h_TR-d.source_table_L_h[i])<=.0051);near(d.TR.reduce((a,v)=>a+v,0)*d.assumed_load_fraction*d.source_factor_L_h_TR,d.conditional_model_total_L_h);assert.equal(d.actual_metered_L_h,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
