import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kh_fogquest_zuquala_pending_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/pending-projects/ethopia");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.residents_approx*d.synthetic_l_person_day,d.synthetic_service_l_day);assert.equal(d.actual_collector_yield,null);assert.equal(d.additional_farm_users,null);assert.ok(d.synthetic_service_l_day>0);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
