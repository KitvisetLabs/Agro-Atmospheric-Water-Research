import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01lh_falda_verde_project_stage_denominator.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-M01LH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/current-projects/chile-falda-verde");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.early_collectors*d.each_m2*d.early_rate_l_m2_day,d.early_derived_l_day);near(d.later_report_l_day/(d.later_collectors*d.each_m2),d.later_conditional_l_m2_day);assert.equal(d.planned_actual,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
