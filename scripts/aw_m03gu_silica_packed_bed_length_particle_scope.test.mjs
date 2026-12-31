import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gu_silica_packed_bed_length_particle_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/0017931094902038");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{d.column_length_cm.forEach((v,i)=>near(v*10/d.particle_diameter_mm,d.length_particle_ratio[i]));near(d.synthetic_linear_pressure_pa_at_short*d.column_length_cm[2]/d.column_length_cm[0],d.synthetic_linear_pressure_pa_at_long);assert.ok(d.synthetic_linear_pressure_pa_at_long>d.synthetic_linear_pressure_pa_at_short);assert.equal(d.actual_pressure_pa,null);assert.equal(d.actual_recovered_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
