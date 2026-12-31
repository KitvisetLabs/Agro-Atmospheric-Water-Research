import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01gs_fog_janus_tilt_source_residual.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01GS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/sstr.202500436");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.vertical_g_cm2_min/d.original_g_cm2_min,d.vertical_original_ratio);near(d.tilt_section_g_cm2_min/d.vertical_g_cm2_min,d.section_tilt_vertical_ratio);near(d.tilt_conclusion_g_cm2_min/d.vertical_g_cm2_min,d.conclusion_tilt_vertical_ratio);near(d.tilt_conclusion_g_cm2_min-d.tilt_section_g_cm2_min,d.tilt_residual);near(d.vertical_g_cm2_min*600,d.vertical_kg_m2_h);near(d.tilt_section_g_cm2_min*600,d.section_tilt_kg_m2_h);near(d.tilt_conclusion_g_cm2_min*600,d.conclusion_tilt_kg_m2_h);assert.equal(d.actual_field_flux,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
