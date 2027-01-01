import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kc_bortolini_refrigeration_power_error_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.research.unipd.it/handle/11577/3157237?mode=complete");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.model_error_percent[1]-d.model_error_percent[0],d.conditional_error_interval_width_pp);near(d.source_conditional_rate_strict_lower_l_h_kw_refrigeration,d.conditional_thermal_l_kwh_lower);assert.equal(d.refrigeration_capacity_not_wall_power,true);assert.equal(d.actual_wall_sec_kwh_l,null);assert.equal(d.actual_validation_sample_size,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
