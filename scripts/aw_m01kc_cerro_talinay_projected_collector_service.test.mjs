import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kc_cerro_talinay_projected_collector_service.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/chile-cerro-talinay");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.projected_gross_l_day/d.built_collectors_2005,d.conditional_equal_l_collector_day);assert.ok(d.projected_gross_l_day/d.earlier_plan_collectors!==d.conditional_equal_l_collector_day);assert.equal(d.observed_delivery,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
