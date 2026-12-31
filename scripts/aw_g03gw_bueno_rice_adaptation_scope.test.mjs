import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gw_bueno_rice_adaptation_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GW");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0378377410002829");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.loss_pct_2006.forEach((v,i)=>near(d.synthetic_reference_kg*(1-v/100),d.synthetic_2006_kg[i]));d.loss_pct_2008.forEach((v,i)=>near(d.synthetic_reference_kg*(1-v/100),d.synthetic_2008_kg[i]));assert.equal(d.irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
