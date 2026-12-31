import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hs_homon_condensate_opportunity_cop.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.18280/ijht.400205");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near((d.cop[1]/d.cop[0]-1)*100,2.25988700565);near((d.cop[2]/d.cop[0]-1)*100,10.73446327684);near((d.eer[2]/d.eer[0]-1)*100,10.92715231788);assert.ok(d.printed_gain[1]!==10.73446327684);assert.equal(d.actual_collected_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
