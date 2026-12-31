import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gx_desiccant_film_area_and_resistance_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GX");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.jstage.jst.go.jp/article/tjsrae/advpub/0/advpub_19-10DC_OA/_pdf#page=3");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.dry_mass_g/1000/(d.film_density_kg_m3*d.estimated_thickness_um*1e-6),d.inferred_area_m2);near(d.fin_count*2*d.fin_width_mm*d.fin_depth_mm*1e-6,d.flat_two_face_area_m2);assert.ok(d.inferred_area_m2>d.flat_two_face_area_m2);assert.equal(d.actual_condensed_mass,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
