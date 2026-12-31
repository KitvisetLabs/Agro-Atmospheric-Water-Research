import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01fy_fog_printed_complement.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01FY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1007/s42452-021-04518-3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.generated_L_h*(1-d.reported_efficiency),d.conditional_complement_L_h);near(d.generated_L_h*d.reported_efficiency,d.conditional_collection_L_h);assert.notEqual(d.conditional_complement_L_h,d.conditional_collection_L_h);assert.equal(d.energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
