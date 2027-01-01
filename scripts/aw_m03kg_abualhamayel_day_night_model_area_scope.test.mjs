import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03kg_abualhamayel_day_night_model_area_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03KG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0011-9164(97)00114-8");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.model_area_water_kg_m2*1000/10000,d.conditional_area_mass_g_cm2);assert.equal(d.night_absorption_day_desorption,true);assert.equal(d.explicit_time_denominator_in_abstract,null);assert.equal(d.actual_collected_mass_kg,null);assert.equal(d.actual_wall_sec,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
