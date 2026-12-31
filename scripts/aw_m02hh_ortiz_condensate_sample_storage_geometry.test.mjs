import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hh_ortiz_condensate_sample_storage_geometry.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HH");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.34117/bjdv7n3-290");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(Math.PI*(d.conditional_inner_diameter_m/2)**2*d.approx_pipe_length_m*1000,d.conditional_cylinder_l);near(d.synthetic_sample_l*60/d.sample_minutes,d.conditional_sample_rate_l_h);assert.ok(d.conditional_cylinder_l>d.synthetic_sample_l);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
