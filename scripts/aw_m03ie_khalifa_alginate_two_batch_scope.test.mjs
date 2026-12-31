import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03ie_khalifa_alginate_two_batch_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03IE");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.3390/polym18232948");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.yield_L_kg_cycle[3]-d.yield_L_kg_cycle[4],.848);near(d.two_batch_yield/(2*d.high_RH_equilibrium_gg),2.05/2.82);assert.ok(d.two_batch_yield>d.high_RH_equilibrium_gg);near(d.final_gg/d.initial_gg,.946/.982);assert.equal(d.verified_raw_balance,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
