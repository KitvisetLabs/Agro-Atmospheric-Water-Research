import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jf_khoury_strasbourg_pesticide_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JF");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.envpol.2024.124564");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.means_ug_l[0]/d.means_ug_l[3],1.381578947368421);near(d.means_ug_l[0]-d.means_ug_l[3],8.7);near(d.detected_ocp/d.highlight_target_ocp,0.7272727272727273);near(d.detected_ocp/d.methods_target_ocp,.8)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
