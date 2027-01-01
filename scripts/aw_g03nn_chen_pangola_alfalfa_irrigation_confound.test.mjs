import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_g03nn_chen_pangola_alfalfa_irrigation_confound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-G03NN");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.tlri.gov.tw/view.php?font-size=l&id=2340&subtheme=&theme=livestock_research");assert.equal(d.partition,"special_applied_agriculture");});
test('source arithmetic and negative controls',()=>{near(d.seedbed_width_cm[1]/d.seedbed_width_cm[0],d.conditional_width_ratio);near(d.seedbed_width_cm[0]/100,d.conditional_width_m[0]);near(d.seedbed_width_cm[1]/100,d.conditional_width_m[1]);assert.equal(d.actual_applied_irrigation_l,null);assert.equal(d.actual_pangola_crop_requirement,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
