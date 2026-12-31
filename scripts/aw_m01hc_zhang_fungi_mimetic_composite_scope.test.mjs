import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hc_zhang_fungi_mimetic_composite_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acssuschemeng.2c01816");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_mg_cm2_h*d.synthetic_area_cm2/1000,d.synthetic_g_h);near(d.rate_mg_cm2_h*10000/1e6,d.rate_kg_m2_h);assert.ok(d.rh_pct[1]<100);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
