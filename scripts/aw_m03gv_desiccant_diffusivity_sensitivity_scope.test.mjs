import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gv_desiccant_diffusivity_sensitivity_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GV");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S1290072901013023");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_d_ref/d.theoretical_tortuosity[1],d.synthetic_d_high_tau);near(d.synthetic_radius_m**2/d.synthetic_d_ref,d.synthetic_time_s[0]);near(d.synthetic_radius_m**2/d.synthetic_d_high_tau,d.synthetic_time_s[1]);near(d.synthetic_time_s[1]/d.synthetic_time_s[0],2.8);assert.equal(d.actual_diffusion_coefficient,null);assert.equal(d.actual_recovered_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
