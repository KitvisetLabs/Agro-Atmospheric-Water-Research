import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fp_baiju_hybrid_component_yield_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0196890425001888");});
test('source arithmetic and negative controls',()=>{near(d.experimental_TEC_ml_h+d.experimental_adsorption_ml_h,d.experimental_hybrid_ml_h);near(d.experimental_TEC_ml_h/d.experimental_hybrid_ml_h,18/80.8);near(d.source_daily_L*1000/d.experimental_hybrid_ml_h,1180/80.8);near(d.experimental_hybrid_ml_h*24/1000,1.9392);assert.equal(d.actual_field_delivery,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
