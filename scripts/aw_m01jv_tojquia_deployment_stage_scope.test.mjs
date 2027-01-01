import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jv_tojquia_deployment_stage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/current-projects/tojquia");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.lower_l_day_2009/d.count_2009,5000/28);near(d.estimated_l_day_2010/d.count_2010,200);assert.equal(d.new_count_2018*d.expected_l_each_day_range_2018[0],1000);assert.equal(d.new_count_2018*d.expected_l_each_day_range_2018[1],2000)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
