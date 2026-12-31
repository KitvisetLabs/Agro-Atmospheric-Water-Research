import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03hi_brar_rice_puddling_water_economic_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03HI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0378377415001432");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.source_irrigation_cm.forEach((v,i)=>near(v*100,d.conditional_irrigation_m3_ha[i]));d.conditional_less_cm.forEach((v,i)=>{near(d.source_irrigation_cm[2]-d.source_irrigation_cm[i],v);near(v/d.source_irrigation_cm[2]*100,d.conditional_less_pct[i])});assert.equal(d.actual_awg_supply_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
