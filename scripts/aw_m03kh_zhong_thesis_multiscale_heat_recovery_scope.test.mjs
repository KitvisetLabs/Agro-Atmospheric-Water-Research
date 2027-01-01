import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kh_zhong_thesis_multiscale_heat_recovery_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://dspace.mit.edu/entities/publication/4cf12fce-c05e-499b-a82b-21a9eb86b0b2");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.source_dual_stage_count,2);assert.equal(d.source_heat_reuse_from_stage1_to_stage2,true);near(d.synthetic_stage_demand_units.reduce((a,b)=>a+b,0),d.synthetic_no_recovery_input_units);near(d.synthetic_no_recovery_input_units-d.synthetic_reusable_heat_units,d.synthetic_with_recovery_input_units);near(1-d.synthetic_with_recovery_input_units/d.synthetic_no_recovery_input_units,d.synthetic_thermal_input_reduction_fraction);assert.equal(d.measured_stage_heat_kwh,null);assert.equal(d.measured_water_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
