import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kn_tojquia_planned_array_capacity.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/latest-news/fogquest-field-project-for-2018-tojquia-guatemala");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.existing_collectors*d.area_m2_each,d.existing_m2);near((d.existing_collectors+d.planned_additional)*d.area_m2_each,d.conditional_total_m2);near((d.conditional_total_m2/d.existing_m2-1)*100,d.conditional_increment_pct);assert.equal(d.completed_additional,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
