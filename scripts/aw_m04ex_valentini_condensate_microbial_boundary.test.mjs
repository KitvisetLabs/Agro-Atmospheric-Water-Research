import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ex_valentini_condensate_microbial_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04EX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://periodicoscientificos.ufmt.br/ojs/index.php/biodiversidade/article/download/9401/6480/33437");});
test('source arithmetic and negative controls',()=>{assert.equal(d.raw_2014_total_coliform_CFU_100mL.filter(Number.isFinite).length,3);assert.equal(d.first_treated_total_coliform_CFU_100mL.filter(Number.isFinite).length,2);assert.equal(d.next_treated_total_coliform_CFU_100mL.filter(Number.isFinite).length,0);near(d.reported_mean_L_h*d.assumed_runtime_h_day*5,d.reported_week_L);near(d.reported_month_L/d.reported_week_L,20);assert.equal(d.qualified_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
