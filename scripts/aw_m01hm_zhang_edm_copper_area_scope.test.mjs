import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hm_zhang_edm_copper_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jece.2025.120789");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.flux_g_cm2_h*10,57);near(d.flux_g_cm2_h*d.coupon_mm[0]*d.coupon_mm[1]/100,22.8);assert.equal(d.actual_area_cm2,null);assert.equal(d.qualified_water,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
