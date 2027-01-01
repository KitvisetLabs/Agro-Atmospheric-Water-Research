import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nc_kaur_rice_first_irrigation_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NC");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1002/ird.3070");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.saved_water_mm*d.l_per_rai_per_mm,d.conditional_water_saved_l_rai);near(d.saved_deep_drainage_mm*d.l_per_rai_per_mm,d.conditional_drainage_delta_l_rai);assert.ok(d.conditional_water_saved_l_rai!==d.conditional_drainage_delta_l_rai);assert.equal(d.actual_awg_increment_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
