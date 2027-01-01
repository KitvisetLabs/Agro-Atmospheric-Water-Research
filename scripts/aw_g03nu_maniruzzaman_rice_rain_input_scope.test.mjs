import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nu_maniruzzaman_rice_rain_input_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-brri/2024/12/8399c34f17fb458fa5e5189884567afc.pdf#page=4");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.kurigram_total_mm[0]-d.kurigram_rain_mm,d.conditional_kurigram_irrigation_mm[0]);near(d.kurigram_total_mm[1]-d.kurigram_rain_mm,d.conditional_kurigram_irrigation_mm[1]);near(d.pirgonj_total_mm[0]-d.pirgonj_rain_mm,d.conditional_pirgonj_irrigation_mm[0]);near(d.pirgonj_total_mm[1]-d.pirgonj_rain_mm,d.conditional_pirgonj_irrigation_mm[1]);near((d.reported_kurigram_cf_mm-d.conditional_kurigram_irrigation_mm[0])/d.reported_kurigram_cf_mm,d.conditional_low_high_irr_reduction[0]);near((d.reported_pirgonj_cf_mm-d.conditional_pirgonj_irrigation_mm[0])/d.reported_pirgonj_cf_mm,d.conditional_low_high_irr_reduction[1]);assert.equal(d.actual_local_crop_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
