import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04hj_formenti_aerosol_phase_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04HJ");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://acp.copernicus.org/articles/25/16127/2025/");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.air_Cl_ug_m3/d.air_Na_ug_m3,39/22);near(d.air_Na_ug_m3+d.air_Cl_ug_m3+d.air_sulfate_ug_m3,70.1);assert.equal(d.actual_liquid_concentration,null);assert.equal(d.liquid_water_content,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
