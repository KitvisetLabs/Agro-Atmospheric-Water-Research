import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gp_rotary_desiccant_uptake_geometric_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GP");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.renene.2004.11.014");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(Math.PI*(d.diameter_m/2)**2,d.face_m2);near(d.face_m2*d.thickness_m,d.envelope_m3);near(d.uptake_kg_h/d.face_m2,d.face_normalized_kg_m2_h);near(d.uptake_kg_h/d.envelope_m3,d.envelope_normalized_kg_m3_h);assert.equal(d.actual_recovered_liquid,null);assert.equal(d.heat_kwh,null);assert.equal(d.whole_cycle_kwh_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
