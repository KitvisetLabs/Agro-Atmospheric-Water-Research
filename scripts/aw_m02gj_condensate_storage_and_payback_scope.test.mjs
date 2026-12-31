import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gj_condensate_storage_and_payback_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.aedb.br/seget/arquivos/artigos15/37822430.pdf");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.estimated_L_workday/d.tanks,22.25);near(d.estimated_L_workday/d.tanks*4,89);assert.ok(d.estimated_L_workday/d.tanks*5>d.tank_L);near(d.annual_volume_m3*d.tariff_BRL_m3,121.03);near(d.install_BRL/(d.annual_volume_m3*d.tariff_BRL_m3),818.1/121.03);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
