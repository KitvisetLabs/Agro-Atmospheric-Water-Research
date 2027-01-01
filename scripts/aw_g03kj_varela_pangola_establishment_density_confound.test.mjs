import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03kj_varela_pangola_establishment_density_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03KJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://revistas.unal.edu.co/index.php/acta_agronomica/article/view/49039");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{for(let i=0;i<3;i++){near(1/d.square_spacing_m[i]**2,d.conditional_positions_m2[i]);near(d.conditional_positions_m2[i]*1600,d.conditional_positions_rai[i]);}near(d.conditional_positions_m2[0]/d.conditional_positions_m2[2],d.density_ratio);assert.equal(d.actual_surviving_plants,null);assert.equal(d.actual_crop_irrigation_l,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
