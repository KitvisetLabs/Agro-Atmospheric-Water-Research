import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01in_wang_droplet_jumping_relative_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01IN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1039/D0TA10123K");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{assert.equal(d.strict_lower,true);near(d.reported_improvement_times_lower*d.scenario_control_ml,d.scenario_conservative_ratio_bound_ml);near(d.scenario_conservative_ratio_bound_ml-d.scenario_control_ml,d.scenario_increment_lower_ml);assert.equal(d.actual_control_ml,null);assert.equal(d.actual_device_yield_ml,null);assert.equal(d.actual_wall_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
