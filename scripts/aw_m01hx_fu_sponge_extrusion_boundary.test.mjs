import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01hx_fu_sponge_extrusion_boundary.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01HX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.jcis.2023.06.142");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(1+d.relative_gain_percent/100,2.85);near(d.blank_dimensions_mm[0]*d.blank_dimensions_mm[1]/100,d.projected_face_cm2);near(d.blank_dimensions_mm.reduce((a,b)=>a*b,1)/1000,d.blank_volume_cm3);assert.equal(d.absolute_yield,null);assert.equal(d.extrusion_energy,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
