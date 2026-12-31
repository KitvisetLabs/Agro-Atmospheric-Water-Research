import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m02hu_nethaji_condensate_sensible_value.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M02HU");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/j.ijrefrig.2019.05.005");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.assumed_cp_kJ_kg_K*(d.synthetic_final_C-d.condensate_temp_C[1]),41.8);near(d.assumed_cp_kJ_kg_K*(d.synthetic_final_C-d.condensate_temp_C[0]),62.7);near(41.8/3600,.011611111111);near(62.7/3600,.017416666667);assert.equal(d.actual_wall_kWh,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
