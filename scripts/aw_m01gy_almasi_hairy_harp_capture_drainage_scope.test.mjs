import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gy_almasi_hairy_harp_capture_drainage_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GY");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://pmc.ncbi.nlm.nih.gov/articles/PMC12749363/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.synthetic_base_capture*d.source_capture_factor_approx,d.synthetic_modified_capture);near(d.synthetic_base_aero*d.synthetic_base_capture*d.synthetic_base_drain,d.synthetic_base_total);d.synthetic_modified_drain.forEach((v,i)=>near(d.synthetic_base_aero*d.synthetic_modified_capture*v,d.synthetic_modified_totals[i]));assert.equal(d.actual_total_efficiency,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
