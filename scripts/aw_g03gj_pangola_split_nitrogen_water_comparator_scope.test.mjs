import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03gj_pangola_split_nitrogen_water_comparator_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03GJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://li01.tci-thaijo.org/index.php/anres/article/view/240446");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{d.n_rates_kg_rai.forEach((x,i)=>near(x*6.25,d.n_rates_kg_ha[i]));near(d.abstract_recommendation_kg_rai*6.25,d.abstract_recommendation_kg_ha);assert.ok(!d.n_rates_kg_rai.includes(d.abstract_recommendation_kg_rai));assert.equal(d.actual_irrigation_l,null);assert.equal(d.actual_yield_response_numeric,null);assert.equal(d.actual_marginal_awg_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
