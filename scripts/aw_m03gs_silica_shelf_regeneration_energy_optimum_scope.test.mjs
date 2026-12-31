import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync(new URL('../docs/aw_m03gs_silica_shelf_regeneration_energy_optimum_scope.json',import.meta.url),'utf8'));
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
test('source identity',()=>{assert.equal(d.id,"AW-M03GS");assert.equal(d.owner,"Kanutsanan Pongpanna");assert.equal(d.source,"https://www.sciencedirect.com/science/article/pii/S0960148197000566");assert.equal(d.partition,"original_machine");});
test('source arithmetic and negative controls',()=>{near(d.velocity_m_s_range[0]*d.synthetic_flow_area_m2*3600*d.synthetic_hours,d.synthetic_air_volume_m3[0]);near(d.velocity_m_s_range[1]*d.synthetic_flow_area_m2*3600*d.synthetic_hours,d.synthetic_air_volume_m3[1]);near(d.synthetic_air_volume_m3[1]/d.synthetic_air_volume_m3[0],.55/.175);near(d.rest_min[2]/d.rest_min[0],6);assert.equal(d.actual_energy_kwh,null);assert.equal(d.actual_recovered_l,null);assert.equal(d.actual_lcow,null);});
test('acceptance held',()=>{assert.equal(d.accepted,null);assert.equal(d.status,'source_scope');});
