import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m04jl_fuzzi_nevalpa_fog_air_ion_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M04JL");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://doi.org/10.1016/1352-2310(95)00298-D");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.concurrent_lwc_mg_m3/1e6/d.assumed_water_density_kg_l,d.conditional_liquid_l_m3_air);near(d.max_ionic_strength_ueq_l*d.conditional_liquid_l_m3_air,d.conditional_ionic_strength_ueq_m3_air);assert.equal(d.actual_tank_concentration,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
