import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01ju_falda_verde_phase_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01JU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/current-projects/chile-falda-verde");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.initial_collectors*d.initial_area_each_m2*d.initial_rate_l_m2_day,432);near(d.reported_2007_l_day/d.reported_2007_count,60);near(d.projected_l_day/(d.reported_2007_count+d.planned_additional),62.5)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
