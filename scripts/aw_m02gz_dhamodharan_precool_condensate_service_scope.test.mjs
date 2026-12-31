import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02gz_dhamodharan_precool_condensate_service_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02GZ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/abs/pii/S0360132319305311");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.condensate_l_h/d.cooling_tr,d.conditional_l_h_per_tr);near(d.cooling_tr*d.nominal_kw_per_tr,d.conditional_nominal_cooling_kw);near(d.ventilation_m3_h/d.control_volume_m3,d.conditional_ach);assert.equal(d.actual_electric_sec,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
