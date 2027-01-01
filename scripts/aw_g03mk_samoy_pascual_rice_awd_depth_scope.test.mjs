import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03mk_samoy_pascual_rice_awd_depth_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03MK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0378429024004271");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.awd_depth_relative_soil_cm[1]-d.awd_depth_relative_soil_cm[0],d.conditional_depth_span_cm);near(d.conditional_depth_span_cm/100*d.rai_m2*1000,d.conditional_surface_slab_l);assert.equal(d.treatments,6);assert.equal(d.actual_irrigation_l,null)});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
