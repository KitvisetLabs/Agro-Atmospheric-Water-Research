import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03fi_thai_awd_intention_not_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03FI");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.mdpi.com/2073-4441/15/3/402");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.GAP_farm_owners+d.non_GAP_farm_owners,d.total_farm_owners);near(d.GAP_farm_owners/d.total_farm_owners,13/28);near(d.non_GAP_farm_owners/d.total_farm_owners,15/28);assert.equal(d.actual_adopters,null);assert.equal(d.actual_marginal_AWG_L,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
