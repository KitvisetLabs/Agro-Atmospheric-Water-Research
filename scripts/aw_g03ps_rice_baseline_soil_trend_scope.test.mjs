import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03ps_rice_baseline_soil_trend_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7);
test('source identity',()=>{assert.equal(d.id,"AW-G03PS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pubmed.ncbi.nlm.nih.gov/19368163/");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{assert.equal(d.repeat_decrease+d.repeat_increase+d.repeat_no_change,d.repeat_fields);near(d.repeat_decrease/d.repeat_fields,d.conditional_decrease_fraction);near(d.repeat_increase/d.repeat_fields,d.conditional_increase_fraction);near(d.repeat_no_change/d.repeat_fields,d.conditional_no_change_fraction);assert.ok(d.repeat_fields<d.baseline_sites);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','actual_daily_demand_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
