import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02fq_agrawal_double_open_cost_rank_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02FQ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0038092X23005868");});
test('source arithmetic and negative controls',()=>{near(d.gross_L_day/d.collector_m2,3.08/5.07);near(d.estimated_USD_L/d.prior_R139_nominal_USD_L,4/7);near(d.estimated_USD_L/(4/7),.21);assert.ok(d.estimated_USD_L/.5>d.prior_R139_nominal_USD_L);assert.equal(d.qualified_local_cost,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
