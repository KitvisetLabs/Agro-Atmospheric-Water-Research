import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03oj_jamaica_ministry_irrigation_trial_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03OJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.nlj.gov.jm/MinistryPapers/1969/19.pdf#page=5");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.selected_apparent_higher_productivity/d.pasture_introductions_strict_lower,d.conditional_upper_fraction);assert.ok(5/201<d.conditional_upper_fraction);assert.equal(d.irrigation_species.length,3);assert.equal(d.irrigation_rate,null);assert.equal(d.trial_yield,null)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
