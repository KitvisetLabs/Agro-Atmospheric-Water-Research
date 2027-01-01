import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02kd_ceccato_simulated_tank_transfer_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02KD");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://thesis.unipd.it/retrieve/0ec6cef7-77f7-4660-879b-3b548d909219/Ceccato_Francesco.pdf#page=17");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.simulated_rover_tank_l/d.simulated_dump_l_s,d.conditional_dump_time_s);near(d.simulated_dump_l_s*3600,d.conditional_dump_rate_l_h);assert.equal(d.simulation_only,true);assert.equal(d.training_results_in_scope,false);assert.equal(d.real_dehumidifier_output_l,null);assert.equal(d.real_awg_sec,null);assert.equal(d.actual_field_transfer_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
