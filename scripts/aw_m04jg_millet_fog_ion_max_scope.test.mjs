import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jg_millet_fog_ion_max_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/S0269-7491(96)00064-4");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.ph_max-d.ph_min,2.91);near(10**(d.ph_max-d.ph_min),10**2.91);near(d.nitrate_max_ueq_l*62/1000,1070.74);near(d.sulfate_max_ueq_l*96/2/1000,1037.76)});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
