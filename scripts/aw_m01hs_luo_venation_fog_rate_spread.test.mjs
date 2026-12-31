import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hs_luo_venation_fog_rate_spread.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jcis.2025.137653");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_cm2_h/100,10.33);near(d.spread_mg_cm2_h/100,.282);near(d.rate_mg_cm2_h*d.area_synthetic_cm2/1000,10.33);near(d.spread_mg_cm2_h/d.rate_mg_cm2_h,.02729912875);assert.equal(d.actual_qualified_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
