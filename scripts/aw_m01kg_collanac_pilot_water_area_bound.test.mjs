import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m01kg_collanac_pilot_water_area_bound.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M01KG");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.fogquest.org/projects/past-projects/peru-collanac");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.reported_sfc_l_m2_day[0]*d.synthetic_mesh_m2,d.conditional_gross_l_day[0]);near(d.reported_sfc_l_m2_day[1]*d.synthetic_mesh_m2,d.conditional_gross_l_day[1]);near(d.reported_annual_precip_mm*d.synthetic_ground_m2,d.conditional_annual_ground_rain_l);assert.equal(d.actual_lfc_area_m2,null);assert.equal(d.actual_cactus_delivery_l,null);});
test('acceptance held',()=>{for(const k of ['accepted','actual_qualified_water_l','actual_field_delivery_l','potability','actual_lcow'])assert.equal(d[k],null);assert.equal(d.status,'source_scope');});
