import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hm_fathieh_starch_vapor_pore_effectiveness.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HM");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubs.acs.org/doi/abs/10.1021/acssuschemeng.5b01301");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.pore_A[0]/10,4.6);near(d.pore_A[1]/10,6.2);near(d.pore_A[2]/10,7.7);for(let i=0;i<2;i++)near(d.synthetic_baseline*(1+d.reported_relative_improvement_percent[i]/100),d.conditional_effectiveness[i]);assert.ok(d.conditional_effectiveness[1]!==d.synthetic_baseline+.13);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
