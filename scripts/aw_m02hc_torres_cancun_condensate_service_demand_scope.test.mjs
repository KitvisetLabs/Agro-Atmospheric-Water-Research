import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hc_torres_cancun_condensate_service_demand_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.ecorfan.org/republicofnicaragua/journal/vol4num6/ECORFAN_Journal_Republic_of_Nicaragua_V4_N6.pdf#page=41");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.source_semester_use_l[0]/d.source_collected_l_day[1],d.conditional_days[0]);near(d.source_semester_use_l[1]/d.source_collected_l_day[0],d.conditional_days[1]);near(d.source_group_rows*d.source_practices_each*d.source_solution_ml_per_practice/1000,d.conditional_solution_l);assert.ok(d.conditional_solution_l>d.source_semester_use_l[1]);assert.equal(d.actual_qualified_substitution_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
