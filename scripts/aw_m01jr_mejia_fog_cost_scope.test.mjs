import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jr_mejia_fog_cost_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JR");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://cms.fogquest.org/projects/past-projects/peru-mejia/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.tree_l_day*d.conditional_days*d.cost_usd_m3/1000,.584);near(d.reported_cost_usd_tree-d.conditional_cost_usd_tree,.016);assert.equal(d.collector_count,20)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
