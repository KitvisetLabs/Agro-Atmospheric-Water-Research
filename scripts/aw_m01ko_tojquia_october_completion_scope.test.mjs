import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ko_tojquia_october_completion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KO");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/latest-news/test");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.construction_reported/d.planned,d.progress_fraction);near(d.planned-d.construction_reported,d.remaining);for(let i=0;i<2;i++)near(d.planned*d.projected_l_each_day[i],d.projected_all_five_l_day[i]);assert.equal(d.actual_flow,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
