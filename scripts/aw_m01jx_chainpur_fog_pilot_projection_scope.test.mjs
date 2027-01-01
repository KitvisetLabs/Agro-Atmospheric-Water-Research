import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01jx_chainpur_fog_pilot_projection_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/latest-news/new-projects-in-nepal");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.planned_max_m2*d.convention_days*d.source_rate_l_day[0],d.projected_l[0]);near(d.planned_max_m2*d.convention_days*d.source_rate_l_day[1],d.projected_l[1]);near(d.projected_l[0]/d.target_people,600);near(d.projected_l[1]/d.target_people,720);assert.equal(d.actual_full_installation,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
