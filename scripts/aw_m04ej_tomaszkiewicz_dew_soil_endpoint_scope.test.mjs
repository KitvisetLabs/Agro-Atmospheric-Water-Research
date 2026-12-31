import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04ej_tomaszkiewicz_dew_soil_endpoint_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('AW-M04EJ source identity',()=>{assert.equal(d.id,'AW-M04EJ');assert.equal(d.source,'https://doi.org/10.1016/j.agrformet.2016.09.009');assert.equal(d.owner,'Kanutsanan Pongpanna');});
test('AW-M04EJ arithmetic and adverse',()=>{near(d.reported_with_dew_above_wilting_pct-d.reported_without_dew_above_wilting_pct,d.conditional_difference_pp);assert.equal(d.reported_setup_vegetation,false);assert.equal(d.reported_shade_confound,true);assert.equal(d.reported_deep_effect_negligible,true);assert.equal(d.actual_plant_survival,null);assert.equal(d.actual_irrigation_qualified_L,null);assert.equal(d.actual_potability,null);});
test('AW-M04EJ evidence hold',()=>{assert.equal(d.status,'source_scope');assert.equal(d.accepted,null);});
