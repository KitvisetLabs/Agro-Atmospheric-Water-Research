import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04fe_xu_yangtze_fog_metal_share_not_concentration.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04FE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jes.2017.09.018");});
test('source arithmetic and negative controls',()=>{near(d.metal_percent.reduce((a,v)=>a+v,0),d.four_sum_pct);near(100-d.four_sum_pct,d.remainder_pct);near(d.EC_uS_cm[0]/1000,.0324);near(d.EC_uS_cm[1]/1000,.4363);assert.equal(d.actual_local_concentrations,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
