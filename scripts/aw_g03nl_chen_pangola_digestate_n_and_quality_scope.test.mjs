import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nl_chen_pangola_digestate_n_and_quality_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?id=2309&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.source_soil_n_pangola_final_percent/d.source_soil_n_initial_percent,d.conditional_soil_n_ratios[0]);near(d.source_soil_n_nilegrass_final_percent/d.source_soil_n_initial_percent,d.conditional_soil_n_ratios[1]);assert.ok(d.nilegrass_apparent_n_recovery_percent[1]>d.pangola_apparent_n_recovery_percent[1]);assert.equal(d.source_plant_nitrate_not_water,true);assert.equal(d.actual_water_nutrient_loading,null);assert.equal(d.actual_qualified_irrigation_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
