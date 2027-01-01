import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02is_sanaye_tec_model_economics.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02IS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S2352484723011411");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.rate_ml_h*d.operating_h/1000,d.derived_l_y);near(d.derived_l_y*d.price_usd_l,d.derived_revenue_usd_y);near(d.performance_ml_h_w*d.conditional_kwh_l,1);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
