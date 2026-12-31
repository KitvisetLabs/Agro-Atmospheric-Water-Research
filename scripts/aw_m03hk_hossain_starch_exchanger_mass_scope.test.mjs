import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03hk_hossain_starch_exchanger_mass_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03HK");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1021/acsomega.8b00131");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.vapor_mass_mg_mg[0]/d.vapor_mass_mg_mg[1],d.ratio_sp_has);near(d.vapor_mass_mg_mg[0]/d.vapor_mass_mg_mg[2],d.ratio_sp_sg);near(d.vapor_mass_mg_mg[0]*d.synthetic_desiccant_kg,d.conditional_vapor_removed_kg);near(d.conditional_vapor_removed_kg*d.reported_regen_fraction_approx,d.synthetic_released_vapor_kg);assert.ok(d.synthetic_released_vapor_kg<d.conditional_vapor_removed_kg);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
